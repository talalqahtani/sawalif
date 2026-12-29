// Private statistics for the site owner.
// Counts only numbers: no names, no audio, no raw IP addresses (visitors are counted by a salted hash).

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const FILE = process.env.STATS_FILE || path.join(__dirname, "stats.json");
const SALT = process.env.STATS_SALT || "jalsa-english";
const TZ = "Asia/Riyadh";
const KEEP_DAYS = 60;
const PHRASES = [
  "Can you repeat that, please?",
  "Please speak slowly.",
  "I didn't understand you.",
  "I'm a beginner.",
  "Can you ask me a question?",
];

const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const hourFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" });
const timeFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const fullFmt = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, dateStyle: "medium", timeStyle: "short", hourCycle: "h23" });

const today = () => dayFmt.format(new Date());
const hourNow = () => Number(hourFmt.format(new Date()));

let data = { firstStart: Date.now(), days: {} };
const visitorSets = {}; // day -> Set of hashes (runtime mirror of data.days[day].visitorIds)
let lastStart = Date.now();
let dirty = false;

function emptyDay() {
  return {
    visitorIds: [],
    visits: 0,
    joins: 0,
    calls: 0,
    callSeconds: 0,
    longCalls: 0,
    skips: 0,
    reports: 0,
    bans: 0,
    phrases: [0, 0, 0, 0, 0],
    hours: new Array(24).fill(0),
    peakOnline: 0,
    peakAt: null,
    callLog: [],
  };
}

function day(d = today()) {
  if (!data.days[d]) data.days[d] = emptyDay();
  if (!visitorSets[d]) visitorSets[d] = new Set(data.days[d].visitorIds);
  return data.days[d];
}

function load() {
  try {
    const raw = JSON.parse(fs.readFileSync(FILE, "utf8"));
    if (raw && raw.days) data = raw;
  } catch {
    /* first run, or no saved file yet */
  }
}

function save() {
  if (!dirty) return;
  // keep only the last KEEP_DAYS days
  const keys = Object.keys(data.days).sort();
  while (keys.length > KEEP_DAYS) delete data.days[keys.shift()];
  try {
    fs.writeFileSync(FILE + ".tmp", JSON.stringify(data));
    fs.renameSync(FILE + ".tmp", FILE);
    dirty = false;
  } catch (e) {
    console.warn("[stats] could not save:", e.message);
  }
}

const hash = (key) => crypto.createHash("sha256").update(SALT + "|" + key).digest("hex").slice(0, 16);
const touch = () => (dirty = true);

// ---------- events ----------
function visit(clientKey) {
  const d = day();
  d.visits += 1;
  d.hours[hourNow()] += 1;
  const h = hash(clientKey || "unknown");
  const set = visitorSets[today()];
  if (!set.has(h)) {
    set.add(h);
    d.visitorIds.push(h);
  }
  touch();
}
function online(n) {
  const d = day();
  if (n > d.peakOnline) {
    d.peakOnline = n;
    d.peakAt = Date.now();
    touch();
  }
}
function join() { day().joins += 1; touch(); }
function callStart() { day().calls += 1; touch(); }
function callEnd(seconds, info = {}) {
  if (!(seconds > 0)) return;
  const d = day();
  d.callSeconds += seconds;
  if (seconds >= 60) d.longCalls += 1;
  if (!d.callLog) d.callLog = [];
  const rec = { at: info.start || Date.now() - seconds * 1000, sec: Math.round(seconds), end: info.reason || "", lv: info.levels || [], up: 0, down: 0, ok: info.audio === undefined ? null : !!info.audio };
  d.callLog.push(rec);
  if (d.callLog.length > 300) d.callLog.shift();
  // Talk minutes per person per day. Calls under 30s (skips) are not counted.
  if (seconds >= 30) {
    if (!d.talk) d.talk = {};
    for (const p of info.people || []) {
      if (!p) continue;
      const h = require("crypto").createHash("sha1").update(String(p)).digest("hex").slice(0, 12);
      d.talk[h] = (d.talk[h] || 0) + seconds;
    }
  }
  touch();
  return rec;
}
function qcard(kind) {
  const d = day();
  const k = { open: "helpOpen", topic: "topicPick", more: "qMore", tr: "trUse" }[kind];
  if (!k) return;
  d[k] = (d[k] || 0) + 1;
  touch();
}
function feedback(text) {
  if (!data.feedback) data.feedback = [];
  data.feedback.push({ at: Date.now(), text });
  if (data.feedback.length > 500) data.feedback.shift();
  touch();
}
function rate(rec, up) {
  const d = day();
  if (up) d.ratesUp = (d.ratesUp || 0) + 1; else d.ratesDown = (d.ratesDown || 0) + 1;
  if (rec) { if (up) rec.up += 1; else rec.down += 1; }
  touch();
}
function skip() { day().skips += 1; touch(); }
function report() { day().reports += 1; touch(); }
function ban() { day().bans += 1; touch(); }
function phrase(i) {
  const d = day();
  if (i >= 0 && i < d.phrases.length) { d.phrases[i] += 1; touch(); }
}

// ---------- page ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDur = (sec) => {
  sec = Math.round(sec || 0);
  if (sec < 60) return `${sec} ث`;
  const m = Math.floor(sec / 60), s = sec % 60;
  return s ? `${m} د ${s} ث` : `${m} د`;
};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function summary(onlineNow) {
  const keys = Object.keys(data.days).sort().reverse();
  const last7 = keys.slice(0, 7);
  const sum = (arr, f) => arr.reduce((t, k) => t + f(data.days[k]), 0);
  const t = day();
  const weekVisitors = new Set(last7.flatMap((k) => data.days[k].visitorIds)).size;
  const hours7 = new Array(24).fill(0);
  last7.forEach((k) => data.days[k].hours.forEach((v, h) => (hours7[h] += v)));
  const phrases7 = [0, 0, 0, 0, 0];
  last7.forEach((k) => data.days[k].phrases.forEach((v, i) => (phrases7[i] += v)));
  return {
    onlineNow,
    today: {
      visitors: t.visitorIds.length,
      visits: t.visits,
      calls: t.calls,
      avgCallSeconds: t.calls ? Math.round(t.callSeconds / t.calls) : 0,
      longCalls: t.longCalls,
      skips: t.skips,
      reports: t.reports,
      bans: t.bans,
      peakOnline: t.peakOnline,
      peakAt: t.peakAt,
      hours: t.hours,
    },
    week: {
      visitors: weekVisitors,
      calls: sum(last7, (d) => d.calls),
      callSeconds: sum(last7, (d) => d.callSeconds),
      longCalls: sum(last7, (d) => d.longCalls),
      hours: hours7,
      phrases: phrases7,
    },
    days: last7.map((k) => ({ date: k, ...data.days[k], visitors: data.days[k].visitorIds.length, visitorIds: undefined })),
    firstStart: data.firstStart,
    lastStart,
  };
}

function bars(hours) {
  const max = Math.max(1, ...hours);
  const busiest = hours.indexOf(Math.max(...hours));
  return hours
    .map((v, h) => {
      const height = Math.round((v / max) * 100);
      const label = h % 3 === 0 ? `<span class="hl">${h}</span>` : `<span class="hl"></span>`;
      return `<div class="bar-col" title="الساعة ${h}:00 — ${v} دخول"><div class="bar${h === busiest && v ? " top" : ""}" style="height:${Math.max(height, v ? 4 : 0)}%"></div>${label}</div>`;
    })
    .join("");
}

function renderPage(onlineNow) {
  const s = summary(onlineNow);
  const t = s.today, w = s.week;
  const busiest = w.hours.indexOf(Math.max(...w.hours));
  const card = (label, value, sub = "") =>
    `<div class="card"><div class="lbl">${label}</div><div class="val">${value}</div>${sub ? `<div class="sub">${sub}</div>` : ""}</div>`;
  const rows = s.days
    .map(
      (d) => `<tr><td>${esc(d.date)}</td><td>${d.visitors}</td><td>${d.calls}</td><td>${fmtDur(d.calls ? d.callSeconds / d.calls : 0)}</td><td>${pct(d.longCalls, d.calls)}%</td><td>${d.skips}</td><td>${d.reports}</td><td>${d.peakOnline}</td></tr>`
    )
    .join("");
  const todayLog = (day().callLog || []).slice().reverse();
  const buckets = (vals) => {
    const b = [0, 0, 0, 0];
    for (const v of vals) b[v < 300 ? 0 : v < 600 ? 1 : v < 1200 ? 2 : 3]++;
    return b;
  };
  const tb = buckets(Object.values(day().talk || {}));
  const tbTotal = tb.reduce((x, y) => x + y, 0);
  const talkBlock = `<h3 style="font-size:15px;margin:18px 0 4px">⏱️ كم سولف كل شخص اليوم</h3>
<p style="font-size:12px;color:#94a3b8;margin:0 0 10px">مجموع مكالماته في اليوم · المكالمات الأقل من 30 ثانية ما تنحسب · ${tbTotal} شخص</p>
<div class="grid" style="margin-bottom:14px">
${card("أقل من 5 دقايق", tb[0], "شخص")}
${card("من 5 إلى 10 دقايق", tb[1], "شخص")}
${card("من 10 إلى 20 دقيقة", tb[2], "شخص")}
${card("أكثر من 20 دقيقة", tb[3], "شخص")}
</div>`;
  const endLbl = { next: "ضغط التالي", left: "انتهت", report: "بلاغ" };
  const lvLbl = { beginner: "مبتدئ", intermediate: "متوسط", any: "-" };
  const logRows = todayLog
    .map((c) => `<tr${c.sec >= 180 ? ' class="good"' : ""}><td>${esc(timeFmt.format(new Date(c.at)))}</td><td><b>${fmtDur(c.sec)}</b></td><td>${c.ok === true ? "✅" : c.ok === false ? "❌" : "-"}</td><td>${"👍".repeat(c.up || 0)}${"👎".repeat(c.down || 0) || (c.up ? "" : "-")}</td><td>${esc(endLbl[c.end] || "-")}</td><td>${esc((c.lv || []).map((l) => lvLbl[l] || "-").join(" / ") || "-")}</td></tr>`)
    .join("");
  const fb = (data.feedback || []).slice().reverse();
  const fbItems = fb
    .map((f) => `<div class="fb"><div class="fb-at">${esc(fullFmt.format(new Date(f.at)))}</div><div class="fb-text">${esc(f.text)}</div></div>`)
    .join("");
  const phraseRows = PHRASES.map((p, i) => `<tr><td dir="ltr" style="text-align:left">${esc(p)}</td><td>${w.phrases[i]}</td></tr>`).join("");

  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="60"><title>إحصائيات جلسة إنجليزي</title>
<style>
tr.good td{background:#fde8e8;color:#b42318}tr.good td b{color:#b42318}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#f6f8f8;color:#0f172a}
main{max-width:760px;margin:0 auto;padding:18px 14px 40px}
h1{font-size:20px;margin:0 0 2px}h2{font-size:16px;margin:26px 0 10px}
.muted{color:#64748b;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media(min-width:640px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px}
.lbl{font-size:12px;color:#64748b}.val{font-size:24px;font-weight:700;margin-top:4px;color:#135b5d}.sub{font-size:11px;color:#94a3b8;margin-top:2px}
.chart{display:flex;align-items:flex-end;gap:3px;height:120px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px 10px 22px;direction:ltr}
.bar-col{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}
.bar{width:100%;background:#9cc9c9;border-radius:3px 3px 0 0}.bar.top{background:#135b5d}
.hl{position:absolute;bottom:-17px;font-size:10px;color:#94a3b8}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;font-size:13px}
th,td{padding:8px 6px;border-bottom:1px solid #eef2f2;text-align:center}th{background:#f1f5f5;font-weight:600;font-size:12px}
.scroll{overflow-x:auto}
.fbs{display:flex;flex-direction:column;gap:8px;max-height:420px;overflow-y:auto}
.fb{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px}
.fb-at{font-size:11px;color:#94a3b8;margin-bottom:4px}.fb-text{font-size:14px;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.note{background:#fff7e6;border:1px solid #f5deb3;border-radius:10px;padding:10px;font-size:12px;color:#7a5b16;margin-top:18px;line-height:1.6}
</style></head><body><main>
<h1>إحصائيات جلسة إنجليزي</h1>
<div class="muted">تتحدث كل دقيقة · ${esc(fullFmt.format(new Date()))} بتوقيت الرياض</div>

<h2>الحين</h2>
<div class="grid">
${card("الموجودين حالياً", s.onlineNow)}
${card("أعلى عدد اليوم", t.peakOnline, t.peakAt ? "الساعة " + timeFmt.format(new Date(t.peakAt)) : "")}
</div>

<h2>اليوم</h2>
<div class="grid">
${card("زوار", t.visitors, `${t.visits} مرة دخول`)}
${card("مكالمات", t.calls)}
${card("متوسط مدة المكالمة", fmtDur(t.avgCallSeconds))}
${card("مكالمات أطول من دقيقة", pct(t.longCalls, t.calls) + "%", `${t.longCalls} من ${t.calls}`)}
${card("ضغطوا التالي (سكب)", t.skips)}
${card("بلاغات", t.reports, t.bans ? `${t.bans} إيقاف` : "")}
</div>

<h2>💡 اقتراحات الزوار (${fb.length})</h2>
<div class="fbs">${fbItems || '<div class="fb"><div class="fb-text" style="color:#94a3b8">ما وصلت اقتراحات للحين</div></div>'}</div>

<h2>مكالمات اليوم (${todayLog.length})</h2>
<div class="grid" style="margin-bottom:10px">
${card("أطول مكالمة اليوم", fmtDur(todayLog.reduce((m, c) => Math.max(m, c.sec), 0)))}
${card("انبسطوا 👍", day().ratesUp || 0, (day().ratesDown || 0) + " ما عجبتهم 👎")}
${card("🆘 ضغطوا «افزع لي»", day().helpOpen || 0, "اختاروا موضوع " + (day().topicPick || 0) + " · سؤال ثاني " + (day().qMore || 0))}
${card("🔤 استخدموا الترجمة", day().trUse || 0, "مرة اليوم")}
${card("❌ ما وصل الصوت", todayLog.filter((c) => c.ok === false).length, "من " + todayLog.length + " مكالمة")}
${card("🔴 فوق 3 دقايق", todayLog.filter((c) => c.sec >= 180).length, "من " + todayLog.length + " مكالمة")}
</div>
${talkBlock}
<div class="scroll"><table><tr><th>الوقت</th><th>المدة</th><th>الصوت</th><th>التقييم</th><th>كيف انتهت</th><th>المستوى</th></tr>${logRows || '<tr><td colspan="6">ما صارت مكالمات اليوم للحين</td></tr>'}</table></div>

<h2>آخر ٧ أيام</h2>
<div class="grid">
${card("زوار", w.visitors)}
${card("مكالمات", w.calls)}
${card("مجموع وقت الكلام", fmtDur(w.callSeconds))}
${card("مكالمات أطول من دقيقة", pct(w.longCalls, w.calls) + "%")}
</div>

<h2>أكثر الأوقات زحمة (آخر ٧ أيام)</h2>
<div class="chart">${bars(w.hours)}</div>
<div class="muted" style="margin-top:6px">${Math.max(...w.hours) ? `أكثر ساعة فيها ناس: ${busiest}:00 إلى ${(busiest + 1) % 24}:00` : "لا توجد بيانات كافية بعد"}</div>

<h2>كل يوم</h2>
<div class="scroll"><table><tr><th>اليوم</th><th>زوار</th><th>مكالمات</th><th>متوسط المدة</th><th>أطول من دقيقة</th><th>سكب</th><th>بلاغات</th><th>أعلى عدد</th></tr>${rows || '<tr><td colspan="8">لا توجد بيانات بعد</td></tr>'}</table></div>


<div class="note">بدأ جمع الإحصائيات: ${esc(fullFmt.format(new Date(s.firstStart)))} · آخر تشغيل للسيرفر: ${esc(fullFmt.format(new Date(s.lastStart)))}<br>
الأرقام تنحفظ في ملف على السيرفر. في الخطة المجانية ممكن تنمسح لما السيرفر ينام أو تنشر تحديث جديد.</div>
</main></body></html>`;
}

function init() {
  load();
  lastStart = Date.now();
  day();
  setInterval(save, 60 * 1000).unref();
  const flush = () => { dirty = true; save(); process.exit(0); };
  process.on("SIGTERM", flush);
  process.on("SIGINT", flush);
}

module.exports = { qcard, init, visit, online, join, callStart, callEnd, rate, feedback, skip, report, ban, phrase, summary, renderPage, save };
