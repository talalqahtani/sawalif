// Jalsa English - random voice calls to practice English
// Matching + WebRTC signaling over Socket.io. Audio flows peer-to-peer.

const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const crypto = require("crypto");
// Stats are optional: if stats.js is missing, everything still works without them
let stats;
try {
  stats = require("./stats");
} catch {
  const noop = () => {};
  stats = { init: noop, visit: noop, online: noop, join: noop, callStart: noop, callEnd: noop, rate: noop, feedback: noop, skip: noop, report: noop, ban: noop, phrase: noop, summary: () => ({}), renderPage: () => "" };
}

const PORT = process.env.PORT || 3000;
// Optional per-call limit in minutes (0 = no limit)
const CALL_LIMIT_MINUTES = Number(process.env.CALL_LIMIT_MINUTES || 0);
// Reports needed before a temporary ban, and ban length
const REPORTS_TO_BAN = Number(process.env.REPORTS_TO_BAN || 3);
const BAN_HOURS = Number(process.env.BAN_HOURS || 24);

const app = express();
app.set("trust proxy", true);
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: false } });

app.use(express.static(path.join(__dirname, "public")));

// ICE servers for WebRTC.
// Phones on mobile networks often can't connect directly, so a TURN relay is needed.
// Option 1 (recommended): Cloudflare TURN, set CF_TURN_KEY_ID and CF_TURN_API_TOKEN.
// Option 2: any TURN server, set TURN_URL (comma separated), TURN_USER and TURN_PASS.
let cfCache = { servers: null, until: 0 };
async function cloudflareTurn() {
  const id = process.env.CF_TURN_KEY_ID, token = process.env.CF_TURN_API_TOKEN;
  if (!id || !token) return null;
  if (cfCache.servers && Date.now() < cfCache.until) return cfCache.servers;
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ttl: 86400 }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) throw new Error("status " + r.status);
    const j = await r.json();
    const list = Array.isArray(j.iceServers) ? j.iceServers : j.iceServers ? [j.iceServers] : [];
    // Browsers warn about port 53, so drop those URLs
    const servers = list
      .map((s) => ({ ...s, urls: [].concat(s.urls).filter((u) => !/:53\b/.test(u)) }))
      .filter((s) => s.urls.length);
    cfCache = { servers, until: Date.now() + 6 * 3600 * 1000 }; // reuse for 6 hours (credentials last 24)
    return servers;
  } catch (e) {
    console.warn("Cloudflare TURN failed:", e.message);
    return cfCache.servers; // keep using the last good ones if any
  }
}

app.get("/config", async (req, res) => {
  const iceServers = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }];
  const cf = await cloudflareTurn();
  if (cf && cf.length) iceServers.push(...cf);
  if (process.env.TURN_URL) {
    iceServers.push({
      urls: process.env.TURN_URL.split(","),
      username: process.env.TURN_USER || "",
      credential: process.env.TURN_PASS || "",
    });
  }
  res.set("Cache-Control", "no-store");
  res.json({ iceServers, callLimitMinutes: CALL_LIMIT_MINUTES, turn: iceServers.length > 1 });
});

// Translation backup (used when the free service refuses the user's phone).
// Optional: set MYMEMORY_EMAIL in Render to raise the free daily limit.
const trHits = new Map();
const trCache = new Map();
app.get("/translate", async (req, res) => {
  const q = String(req.query.q || "").trim().slice(0, 200);
  const pair = req.query.pair === "en|ar" ? "en|ar" : "ar|en";
  if (!q) return res.status(400).json({ error: "empty" });
  const ip = String(req.headers["x-forwarded-for"] || req.ip || "").split(",")[0].trim();
  const now = Date.now();
  const hits = (trHits.get(ip) || []).filter((x) => now - x < 60000);
  if (hits.length >= 20) return res.status(429).json({ error: "limit" });
  hits.push(now); trHits.set(ip, hits);
  const key = pair + "|" + q;
  if (trCache.has(key)) return res.json({ text: trCache.get(key) });
  try {
    let url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q) + "&langpair=" + pair;
    if (process.env.MYMEMORY_EMAIL) url += "&de=" + encodeURIComponent(process.env.MYMEMORY_EMAIL);
    const r = await fetch(url, { signal: AbortSignal.timeout(7000) });
    const j = await r.json();
    let text = j && j.responseData && j.responseData.translatedText;
    const ms = ((j && j.matches) || []).filter((m) => m.translation && Number(m.match) >= 0.8 && Number(m.quality) > 0);
    ms.sort((x, y) => Number(y.quality) - Number(x.quality) || Number(y.match) - Number(x.match));
    if (ms.length && Number(ms[0].quality) >= 50) text = ms[0].translation;
    text = String(text || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
    if (!text || j.quotaFinished || /MYMEMORY WARNING/i.test(text)) return res.status(503).json({ error: "unavailable" });
    if (trCache.size > 2000) trCache.clear();
    trCache.set(key, text);
    res.json({ text });
  } catch (e) {
    res.status(503).json({ error: "unavailable" });
  }
});

app.get("/health", (req, res) => res.send("ok"));

// ---------- private stats page: /stats?key=YOUR_STATS_KEY ----------
// Set STATS_KEY in Render > Environment. Without it the page stays off.
function statsAllowed(req) {
  const secret = process.env.STATS_KEY;
  if (!secret) return false;
  const given = String(req.query.key || "");
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}
app.get("/stats", (req, res) => {
  if (!statsAllowed(req)) return res.status(404).send("Not found");
  res.set("Cache-Control", "no-store").send(stats.renderPage(io.engine.clientsCount));
});
app.get("/stats.json", (req, res) => {
  if (!statsAllowed(req)) return res.status(404).json({ error: "not found" });
  res.set("Cache-Control", "no-store").json(stats.summary(io.engine.clientsCount));
});

// ---------- state (in memory) ----------
const waiting = []; // sockets waiting for a partner
const partners = new Map(); // socket.id -> partner socket.id
const reports = new Map(); // clientKey -> { count, reporters:Set }
const bans = new Map(); // clientKey -> ban expiry timestamp
const feedbackTimes = new Map(); // clientKey -> recent suggestion timestamps
const lastPartner = new Map(); // socket.id -> last partner clientKey (to avoid instant rematch)

const LEVELS = ["any", "beginner", "intermediate", "advanced"];
const LEVEL_RELAX_MS = Number(process.env.LEVEL_RELAX_SECONDS || 10) * 1000;
const GENDERS = ["m", "f"];

function clientKey(socket) {
  const fwd = socket.handshake.headers["x-forwarded-for"];
  return (fwd ? fwd.split(",")[0] : socket.handshake.address || "").trim();
}

function isBanned(key) {
  const until = bans.get(key);
  if (!until) return false;
  if (Date.now() > until) {
    bans.delete(key);
    reports.delete(key);
    return false;
  }
  return true;
}

function cleanName(name) {
  return String(name || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 20);
}

function compatible(a, b) {
  if (a.id === b.id) return false;
  // Don't instantly rematch the person you just left
  if (lastPartner.get(a.id) === b.id || lastPartner.get(b.id) === a.id) return false;
  if (a.data.pref === "same" && b.data.gender !== a.data.gender) return false;
  if (b.data.pref === "same" && a.data.gender !== b.data.gender) return false;
  if (a.data.level !== "any" && b.data.level !== "any" && a.data.level !== b.data.level) {
    // Prefer the same level, but don't make anyone wait forever
    const now = Date.now();
    const relaxed = (s) => s.data.waitSince && now - s.data.waitSince >= LEVEL_RELAX_MS;
    if (!relaxed(a) && !relaxed(b)) return false;
  }
  return true;
}

function removeFromQueue(socket) {
  const i = waiting.indexOf(socket);
  if (i !== -1) waiting.splice(i, 1);
}

function broadcastOnline() {
  io.emit("online", io.engine.clientsCount);
  stats.online(io.engine.clientsCount);
}

function pair(socket, other) {
  partners.set(socket.id, other.id);
  partners.set(other.id, socket.id);
  socket.data.waitSince = null;
  other.data.waitSince = null;
  const startedAt = Date.now();
  socket.data.callStart = startedAt;
  other.data.callStart = startedAt;
  socket.data.audioOk = other.data.audioOk = false;
  stats.callStart();
  const topic = socket.data.topic !== "any" ? socket.data.topic : other.data.topic;
  const seed = Math.floor(Math.random() * 1000);
  // "other" has waited longer, so it starts the WebRTC offer
  other.emit("matched", { partnerName: socket.data.name, partnerLevel: socket.data.level, initiator: true, topic, seed });
  socket.emit("matched", { partnerName: other.data.name, partnerLevel: other.data.level, initiator: false, topic, seed });
}

function tryMatch(socket) {
  for (let i = 0; i < waiting.length; i++) {
    const other = waiting[i];
    if (other.connected && compatible(socket, other)) {
      waiting.splice(i, 1);
      pair(socket, other);
      return true;
    }
  }
  socket.data.waitSince = Date.now();
  waiting.push(socket);
  socket.emit("waiting");
  return false;
}

// Re-check the queue now and then, so people with different levels
// get matched once they have waited long enough
setInterval(() => {
  for (let i = 0; i < waiting.length; i++) {
    for (let j = i + 1; j < waiting.length; j++) {
      const a = waiting[i], b = waiting[j];
      if (a.connected && b.connected && compatible(a, b)) {
        waiting.splice(j, 1);
        waiting.splice(i, 1);
        pair(b, a); // a waited longer, so it starts the offer
        i--;
        break;
      }
    }
  }
}, 2000).unref();

function endPair(socket, reason) {
  const pid = partners.get(socket.id);
  if (!pid) return;
  partners.delete(socket.id);
  partners.delete(pid);
  const partnerSock = io.sockets.sockets.get(pid);
  if (socket.data.callStart) {
    const rec = stats.callEnd((Date.now() - socket.data.callStart) / 1000, {
      start: socket.data.callStart,
      reason,
      levels: [socket.data.level, partnerSock ? partnerSock.data.level : ""],
      people: [socket.data.pid, partnerSock ? partnerSock.data.pid : ""],
      audio: !!(socket.data.audioOk || (partnerSock && partnerSock.data.audioOk)),
    });
    socket.data.lastCall = rec;
    if (partnerSock) partnerSock.data.lastCall = rec;
  }
  socket.data.callStart = null;
  // Remember who they last talked to, so a report right after the call still counts
  socket.data.lastPartnerId = pid;
  const partner = io.sockets.sockets.get(pid);
  if (partner) {
    partner.data.lastPartnerId = socket.id;
    partner.data.callStart = null;
    lastPartner.set(socket.id, partner.id);
    lastPartner.set(partner.id, socket.id);
    partner.emit("partner-left", { reason });
  }
}

// ---------- sockets ----------
io.on("connection", (socket) => {
  socket.data.key = clientKey(socket);
  // Anonymous device id (random, from the browser) to count talk minutes per person
  const did = String((socket.handshake.auth && socket.handshake.auth.did) || "").replace(/[^a-z0-9]/gi, "").slice(0, 40);
  socket.data.pid = did || socket.data.key;
  stats.visit(socket.data.key);
  broadcastOnline();

  socket.on("join", (info = {}) => {
    if (isBanned(socket.data.key)) {
      socket.emit("banned", { hours: BAN_HOURS });
      return;
    }
    const name = cleanName(info.name); // optional now
    if (!GENDERS.includes(info.gender) || info.adult !== true) {
      socket.emit("error-msg", "invalid");
      return;
    }
    socket.data.name = name;
    socket.data.gender = info.gender;
    socket.data.pref = info.pref === "same" ? "same" : "any";
    socket.data.level = LEVELS.includes(info.level) ? info.level : "any";
    socket.data.topic = String(info.topic || "any").slice(0, 20);
    stats.join();
    if (partners.has(socket.id)) stats.skip(); // pressed "Next" during a call

    endPair(socket, "next");
    removeFromQueue(socket);
    tryMatch(socket);
  });

  // WebRTC signaling relay (only to the current partner)
  socket.on("signal", (data) => {
    const pid = partners.get(socket.id);
    if (pid) io.to(pid).emit("signal", data);
  });

  // Keep both sides on the same question card
  socket.on("question", (index) => {
    const pid = partners.get(socket.id);
    if (pid && Number.isInteger(index)) io.to(pid).emit("question", index);
  });

  // Ready phrases: relay the phrase number to the partner (0-4 only)
  socket.on("phrase", (index) => {
    const pid = partners.get(socket.id);
    if (pid && Number.isInteger(index) && index >= 0 && index < 5) {
      io.to(pid).emit("phrase", index);
      stats.phrase(index);
    }
  });

  // Suggestions from the home page (no name, max 3 per hour per network)
  socket.on("feedback", (text, cb) => {
    const reply = typeof cb === "function" ? cb : () => {};
    if (typeof text !== "string") return reply({ ok: false });
    const clean = text.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, 500);
    if (clean.length < 3) return reply({ ok: false });
    const now = Date.now();
    const list = (feedbackTimes.get(socket.data.key) || []).filter((t) => now - t < 3600 * 1000);
    if (list.length >= 3) return reply({ ok: false, error: "limit" });
    list.push(now);
    feedbackTimes.set(socket.data.key, list);
    stats.feedback(clean);
    reply({ ok: true });
  });

  // Thumbs up/down after a call (once per call)
  socket.on("qcard", (kind) => {
    if (["open", "topic", "more", "tr"].includes(kind) && stats.qcard) stats.qcard(kind);
  });
  socket.on("audio-ok", () => {
    if (partners.get(socket.id)) socket.data.audioOk = true;
  });
  socket.on("rate", (up) => {
    const rec = socket.data.lastCall;
    if (!rec || socket.data.ratedCall === rec) return;
    socket.data.ratedCall = rec;
    stats.rate(rec, up === true);
  });

  socket.on("leave", () => {
    endPair(socket, "left");
    removeFromQueue(socket);
  });

  socket.on("report", () => {
    const pid = partners.get(socket.id) || socket.data.lastPartnerId;
    const target = pid && io.sockets.sockets.get(pid);
    if (!target) return;
    const key = target.data.key;
    const entry = reports.get(key) || { count: 0, reporters: new Set() };
    if (!entry.reporters.has(socket.data.key)) {
      entry.reporters.add(socket.data.key);
      entry.count += 1;
      stats.report();
      reports.set(key, entry);
      console.log(`[report] ${key} now has ${entry.count} report(s)`);
    }
    endPair(socket, "report");
    if (entry.count >= REPORTS_TO_BAN) {
      bans.set(key, Date.now() + BAN_HOURS * 3600 * 1000);
      stats.ban();
      removeFromQueue(target);
      target.emit("banned", { hours: BAN_HOURS });
      console.log(`[ban] ${key} banned for ${BAN_HOURS}h`);
    }
  });

  socket.on("disconnect", () => {
    endPair(socket, "left");
    removeFromQueue(socket);
    lastPartner.delete(socket.id);
    broadcastOnline();
  });
});

stats.init();

server.listen(PORT, () => {
  console.log(`Jalsa English running on http://localhost:${PORT}`);
});
