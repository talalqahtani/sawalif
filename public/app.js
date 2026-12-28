(() => {
  "use strict";

  // ---------- text ----------
  const T = {
    ar: {
      brand: "جلسة إنجليزي", online: "الموجودين حالياً:",
      heroLine: "محادثـــــة إنجليـــــــزي صـــوتيـــة",
      pVoice: "صوت فقط", pCam: "بدون كاميرا", pReg: "بدون تسجيل", pEmb: "بدون إحراج",
      you: "أنت", partner: "شريكك",
      fbLink: "💡 عندك اقتراح لجلسة إنجليزي؟", fbPh: "اكتب اقتراحك أو أي شي تبيه يكون في جلسة إنجليزي", fbNote: "بدون اسم · ما نشوف إلا اللي تكتبه", fbSend: "إرسال", fbThanks: "وصلنا اقتراحك، شكراً لك 🙏", fbShort: "اكتب اقتراحك أول.", fbLimit: "أرسلت اقتراحات كثير، جرّب بعد شوي.",
      heroTitle: "ودك تمارس الإنجليزي بس ما عندك أحد؟",
      heroSub: "هنا تقدر تسولف بالإنجليزي مع ناس يتعلمون مثلك", heroTags: "صوت فقط · بدون كاميرا · بدون تسجيل · بدون إحراج",
      name: "اسمك", namePh: "اسمك الأول", iam: "أنا", man: "رجل", woman: "امرأة",
      talkWith: "أبي أسولف مع", anyone: "أسولف مع الكل", sameOnly: "نفس الجنس فقط",
      level: "مستواك", lvlBeg: "مبتدئ", lvlInt: "متوسط", lvlAdv: "متقدم",
      topic: "وش تبون تسولفون عنه؟", tAny: "أي شي", tDaily: "الحياة اليومية", tTravel: "السفر",
      tWork: "الشغل والمقابلات", tMovies: "أفلام ومسلسلات", tFood: "الأكل", tDreams: "أحلام وطموحات",
      adult: "عمري 18 سنة أو أكثر وألتزم بالاحترام وآداب المحادثة.", start: "خذ مقعدك",
      privacy: "صوت بس، وما يبان إلا اسمك الأول، يعني لا تشيل هم الإحراج.",
      searching: "ندوّر لك على أحد...", waitHint: "لو طوّل الانتظار، جرّب تختار \"أسولف مع الكل\".",
      wordOfDay: "كلمة اليوم", cancel: "إلغاء",
      connecting: "جاري الاتصال...", live: "متصل", phrasesBtn: "ما أعرف وش أقول", sentLabel: "أرسلتها",
      mute: "كتم", unmute: "تشغيل", next: "التالي", end: "إنهاء", report: "إبلاغ عن هذا الشخص",
      callEnded: "انتهت المكالمة", partnerLeft: "الطرف الثاني طلع من المكالمة.",
      howWas: "كيف كانت المكالمة؟", thanks: "شكرًا على رأيك!",
      again: "كلّم شخص جديد", home: "الصفحة الرئيسية", reportAfter: "صار شي سيء؟ بلّغ عنه",
      reported: "تم الإبلاغ. شكرًا لأنك تساعدنا نخلي المكان محترم.",
      confirmReport: "متأكد تبي تبلّغ عن هذا الشخص؟ بتنتهي المكالمة.",
      bannedTitle: "تم إيقافك مؤقتًا", bannedSub: (h) => `وصلتنا بلاغات عن حسابك. تقدر ترجع بعد ${h} ساعة.`,
      timeUp: "خلص وقت المكالمة.",
      errName: "اكتب اسمك.", errGender: "اختر رجل أو امرأة.", errAdult: "لازم تضغط على مربع العمر والالتزام عشان تكمل.", errLevel: "اختر مستواك.",
      errMic: "ما قدرنا نشغّل المايك. حدّث الصفحة واضغط خذ مقعدك واختر السماح. لو ما زبط: الإعدادات ← التطبيقات ← Safari ← الميكروفون ← اسأل أو سماح.",
      errConn: "انقطع الاتصال بالسيرفر. جاري المحاولة...",
      langBtn: "English", title: "جلسة إنجليزي | محادثة إنجليزي صوتية",
    },
    en: {
      brand: "Jalsa English", online: "Online now:",
      heroLine: "English voice conversations",
      pVoice: "Voice only", pCam: "No camera", pReg: "No sign-up", pEmb: "No embarrassment",
      you: "You", partner: "Your partner",
      fbLink: "💡 Got a suggestion for Jalsa English?", fbPh: "Write your suggestion or anything you want to see in Jalsa English", fbNote: "No name · we only see what you write", fbSend: "Send", fbThanks: "Got it, thank you 🙏", fbShort: "Please write your suggestion first.", fbLimit: "Too many suggestions, try again later.",
      heroTitle: "Want to practice English but have no one to talk to?",
      heroSub: "Here you can talk in English with people learning just like you", heroTags: "Voice only · No camera · No sign-up · No embarrassment",
      name: "Your name", namePh: "First name", iam: "I am", man: "A man", woman: "A woman",
      talkWith: "I want to talk with", anyone: "Talk with everyone", sameOnly: "Same gender only",
      level: "Your level", lvlBeg: "Beginner", lvlInt: "Intermediate", lvlAdv: "Advanced",
      topic: "What do you want to talk about?", tAny: "Anything", tDaily: "Daily life", tTravel: "Travel",
      tWork: "Work & interviews", tMovies: "Movies & shows", tFood: "Food", tDreams: "Dreams & goals",
      adult: "I'm 18 or older and I'll stay respectful and polite.", start: "Take your seat",
      privacy: "Voice only, and only your first name shows, so don't worry about feeling embarrassed.",
      searching: "Finding someone for you...", waitHint: "Taking long? Try choosing \"Talk with everyone\".",
      wordOfDay: "Word of the day", cancel: "Cancel",
      connecting: "Connecting...", live: "Connected", phrasesBtn: "I don't know what to say", sentLabel: "Sent",
      mute: "Mute", unmute: "Unmute", next: "Next", end: "End", report: "Report this person",
      callEnded: "Call ended", partnerLeft: "The other person left the call.",
      howWas: "How was the call?", thanks: "Thanks for the feedback!",
      again: "Talk to someone new", home: "Home", reportAfter: "Something bad happened? Report",
      reported: "Reported. Thanks for helping keep this place respectful.",
      confirmReport: "Report this person? The call will end.",
      bannedTitle: "You're temporarily blocked", bannedSub: (h) => `We received reports about you. You can come back in ${h} hours.`,
      timeUp: "Call time is up.",
      errName: "Enter your name.", errGender: "Choose man or woman.", errAdult: "Please tick the age and respect box to continue.", errLevel: "Choose your level.",
      errMic: "We couldn't turn on your microphone. Reload, tap Take your seat and choose Allow. On iPhone: Settings > Apps > Safari > Microphone > Ask or Allow.",
      errConn: "Lost connection to the server. Retrying...",
      langBtn: "العربية", title: "Jalsa English | Practice English with real people",
    },
  };


  const WORDS = [
    ["Grateful", "ممتن"], ["Curious", "فضولي"], ["Achieve", "يحقق"], ["Confident", "واثق"],
    ["Opportunity", "فرصة"], ["Improve", "يطوّر"], ["Honest", "صادق"], ["Journey", "رحلة"],
    ["Patient", "صبور"], ["Challenge", "تحدّي"], ["Explore", "يستكشف"], ["Brave", "شجاع"],
  ];

  // ---------- helpers ----------
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };
  let lang = store.get("lang") === "en" ? "en" : "ar";
  const t = (k) => T[lang][k];

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $("lang-btn").textContent = t("langBtn");
    $("mute-btn").querySelector("[data-i18n]").textContent = muted ? t("unmute") : t("mute");
    if (inCall && connected) $("call-status").textContent = t("live");
    if (inCall) showPartner();
  }

  function show(name) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $("screen-" + name).classList.add("active");
    window.scrollTo(0, 0);
  }

  // ---------- state ----------
  let did = "";
  try {
    did = localStorage.getItem("jalsa_did") || "";
    if (!did) { did = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("jalsa_did", did); }
  } catch (e) {}
  const socket = io({ transports: ["websocket", "polling"], auth: { did } });
  let config = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }], callLimitMinutes: 0 };
  let localStream = null;
  let pc = null;
  let pendingCandidates = [];
  let joinInfo = null;
  let inCall = false;
  let connected = false;
  let muted = false;
  let timerId = null;
  let startedAt = 0;

  const loadConfig = () => fetch("/config", { cache: "no-store" }).then((r) => r.json()).then((c) => { config = c; }).catch(() => {});
  loadConfig();
  setInterval(loadConfig, 6 * 3600 * 1000); // TURN credentials expire, refresh them

  // ---------- form ----------
  const form = $("join-form");
  // Restore saved choices
  ["gender", "pref", "level"].forEach((n) => {
    const v = store.get(n);
    const el = v && form.querySelector(`input[name="${n}"][value="${v}"]`);
    if (el) el.checked = true;
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("form-error");
    const gender = form.querySelector('input[name="gender"]:checked')?.value;
    const pref = form.querySelector('input[name="pref"]:checked')?.value || "any";
    const level = form.querySelector('input[name="level"]:checked')?.value || "beginner";
    const adult = $("adult").checked;

    if (!gender) return (err.textContent = t("errGender"));
    if (!adult) return (err.textContent = t("errAdult"));
    err.textContent = "";

    const mic = await ensureMic();
    if (mic !== true) return (err.textContent = t("errMic") + (mic ? ` (${mic})` : ""));

    store.set("gender", gender); store.set("pref", pref); store.set("level", level);
    joinInfo = { gender, pref, level, adult: true };
    findPartner();
  });

  async function ensureMic() {
    if (localStream && localStream.getAudioTracks().some((tr) => tr.readyState === "live")) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return "NoMediaDevices";
    try {
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch (e1) {
      // Some phones reject the extra audio options: retry with the simplest request
      if (e1 && e1.name === "NotAllowedError") return e1.name;
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e2) {
        return (e2 && e2.name) || "Error";
      }
    }
    setMuted(false);
    return true;
  }

  function findPartner() {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)];
    $("tip-word").textContent = w[0];
    $("tip-mean").textContent = w[1];
    show("wait");
    socket.emit("join", joinInfo);
  }

  $("cancel-btn").addEventListener("click", () => {
    socket.emit("leave");
    show("home");
  });

  // ---------- call ----------
  socket.on("matched", async ({ partnerName: pName, partnerLevel: pLevel, initiator }) => {
    partnerName = pName || "";
    partnerLevel = pLevel || "";
    inCall = true;
    connected = false;
    showPartner();
    $("call-status").textContent = t("connecting");
    $("call-status").classList.remove("live");
    $("timer").textContent = "00:00";
    resetPhrases();
    show("call");
    if (navigator.vibrate) navigator.vibrate(80);

    createPeer();
    if (initiator) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("signal", { sdp: pc.localDescription });
    }
  });

  let connectTimer = null;
  function createPeer() {
    closePeer();
    clearTimeout(connectTimer);
    connectTimer = setTimeout(() => {
      // Voice never connected (network blocks it). Try someone else instead of waiting forever.
      if (inCall && !connected) nextPartner();
    }, 15000);
    pendingCandidates = [];
    pc = new RTCPeerConnection({ iceServers: config.iceServers });
    localStream.getTracks().forEach((tr) => pc.addTrack(tr, localStream));

    pc.ontrack = (ev) => {
      const audio = $("remote-audio");
      audio.srcObject = ev.streams[0];
      audio.play().catch(() => {});
      watchLevels(ev.streams[0]);
    };
    pc.onicecandidate = (ev) => {
      if (ev.candidate) socket.emit("signal", { candidate: ev.candidate });
    };
    pc.onconnectionstatechange = () => {
      if (!pc) return;
      if (pc.connectionState === "connected" && !connected) {
        socket.emit("audio-ok");
        connected = true;
        $("call-status").textContent = t("live");
        $("call-status").classList.add("live");
        startTimer();
      }
      if (pc.connectionState === "failed") {
        // Could not connect (strict network). Move on to someone else.
        nextPartner();
      }
    };
  }

  socket.on("signal", async (data) => {
    if (!pc) return;
    try {
      if (data.sdp) {
        await pc.setRemoteDescription(data.sdp);
        for (const c of pendingCandidates) await pc.addIceCandidate(c).catch(() => {});
        pendingCandidates = [];
        if (data.sdp.type === "offer") {
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit("signal", { sdp: pc.localDescription });
        }
      } else if (data.candidate) {
        if (pc.remoteDescription) await pc.addIceCandidate(data.candidate).catch(() => {});
        else pendingCandidates.push(data.candidate);
      }
    } catch (e) {
      console.warn("signal error", e);
    }
  });

  function closePeer() {
    stopTimer();
    if (pc) {
      pc.ontrack = pc.onicecandidate = pc.onconnectionstatechange = null;
      pc.close();
      pc = null;
    }
    $("remote-audio").srcObject = null;
    connected = false;
    stopLevels();
    clearTimeout(connectTimer);
  }

  // ---------- who is talking (rings on the chair) ----------
  let audioCtx = null, levelRaf = 0, levelSrcs = [];
  function watchLevels(remoteStream) {
    stopLevels();
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const mk = (stream) => {
        const src = audioCtx.createMediaStreamSource(stream);
        const an = audioCtx.createAnalyser(); an.fftSize = 512;
        src.connect(an); levelSrcs.push(src);
        return an;
      };
      const remote = mk(remoteStream);
      const local = localStream ? mk(localStream) : null;
      const buf = new Uint8Array(512);
      const level = (an) => {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
        return Math.sqrt(sum / buf.length);
      };
      let rHold = 0, lHold = 0;
      const tick = () => {
        const r = level(remote), l = local && !muted ? level(local) : 0;
        rHold = r > 0.035 ? 8 : Math.max(0, rHold - 1);
        lHold = l > 0.035 ? 8 : Math.max(0, lHold - 1);
        $("partner-seat").classList.toggle("talking", rHold > 0);
        $("you-seat").classList.toggle("talking", lHold > 0);
        $("talk-wave").classList.toggle("on", rHold > 0 || lHold > 0);
        levelRaf = requestAnimationFrame(tick);
      };
      tick();
    } catch (e) { /* level meter is only decoration */ }
  }
  function stopLevels() {
    cancelAnimationFrame(levelRaf);
    levelSrcs.forEach((s) => { try { s.disconnect(); } catch (e) { /* ignore */ } });
    levelSrcs = [];
    ["partner-seat", "you-seat", "talk-wave"].forEach((id) => { const el = $(id); if (el) el.classList.remove("talking", "on"); });
  }

  function startTimer() {
    startedAt = Date.now();
    stopTimer();
    timerId = setInterval(() => {
      const s = Math.floor((Date.now() - startedAt) / 1000);
      $("timer").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      if (config.callLimitMinutes > 0 && s >= config.callLimitMinutes * 60) {
        endCall(t("timeUp"));
      }
    }, 1000);
  }
  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function setMuted(m) {
    muted = m;
    if (localStream) localStream.getAudioTracks().forEach((tr) => { tr.enabled = !m; });
    const btn = $("mute-btn");
    btn.setAttribute("aria-pressed", String(m));
    btn.querySelector("[data-i18n]").textContent = m ? t("unmute") : t("mute");
  }

  $("mute-btn").addEventListener("click", () => setMuted(!muted));

  // ---------- ready phrases ----------
  const PHRASES = [
    { en: "Can you repeat that, please?", ar: "ممكن تعيد" },
    { en: "Please speak slowly.", ar: "تكلم ببطء لو سمحت" },
    { en: "I didn't understand you.", ar: "ما فهمت عليك" },
    { en: "I'm a beginner.", ar: "أنا مبتدئ" },
    { en: "Can you ask me a question?", ar: "اسألني سؤال" },
  ];
  let partnerName = "";
  let partnerLevel = "";
  let lastPhraseAt = 0;

  function showPartner() {
    $("partner-name").textContent = partnerName || t("partner");
    const lv = partnerLevel === "beginner" ? t("lvlBeg") : partnerLevel === "intermediate" ? t("lvlInt") : "";
    $("partner-level").textContent = lv ? " · " + lv : "";
  }

  (function buildPhrases() {
    const panel = $("phrases-panel");
    PHRASES.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "phrase-item";
      const en = document.createElement("span"); en.className = "en"; en.textContent = p.en;
      const ar = document.createElement("span"); ar.className = "ar"; ar.textContent = p.ar;
      b.append(en, ar);
      b.addEventListener("click", () => sendPhrase(i));
      panel.appendChild(b);
    });
  })();

  function togglePhrases(open) {
    const btn = $("phrases-btn");
    const isOpen = open ?? btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(isOpen));
    $("phrases-panel").classList.toggle("hidden", !isOpen);
  }
  $("phrases-btn").addEventListener("click", () => togglePhrases());

  function addBubble(i, mine, from) {
    const p = PHRASES[i];
    if (!p) return;
    const feed = $("phrase-feed");
    const wrap = document.createElement("div");
    wrap.className = "bubble " + (mine ? "mine" : "theirs");
    if (!mine) {
      const who = document.createElement("div"); who.className = "who"; who.dir = "auto"; who.textContent = from;
      wrap.appendChild(who);
    }
    const text = document.createElement("div"); text.className = "text"; text.textContent = p.en;
    const sub = document.createElement("div"); sub.className = "sub-line";
    sub.textContent = mine ? t("sentLabel") + " ✓" : p.ar;
    wrap.append(text, sub);
    feed.appendChild(wrap);
    while (feed.children.length > 3) feed.removeChild(feed.firstChild);
  }

  function sendPhrase(i) {
    if (!inCall) return;
    const now = Date.now();
    if (now - lastPhraseAt < 1500) return; // avoid spamming
    lastPhraseAt = now;
    socket.emit("phrase", i);
    addBubble(i, true);
    togglePhrases(false);
  }
  socket.on("phrase", (i) => {
    if (inCall && Number.isInteger(i)) addBubble(i, false, partnerName || t("partner"));
  });

  function resetPhrases() {
    $("phrase-feed").textContent = "";
    togglePhrases(false);
  }

  function nextPartner() {
    closePeer();
    inCall = false;
    findPartner(); // server ends the current pair on join
  }
  $("next-btn").addEventListener("click", nextPartner);

  function endCall(message) {
    closePeer();
    if (inCall) socket.emit("leave");
    inCall = false;
    $("end-title").textContent = t("callEnded");
    $("end-sub").textContent = message || "";
    $("rate-box").classList.remove("hidden");
    $("rate-thanks").classList.add("hidden");
    $("report-after").classList.remove("hidden");
    document.querySelectorAll("[data-rate]").forEach((b) => b.classList.remove("chosen"));
    show("end");
  }
  $("end-btn").addEventListener("click", () => endCall(""));

  socket.on("partner-left", () => {
    if (!inCall) return;
    inCall = false;
    closePeer();
    endCall(t("partnerLeft"));
  });

  function report() {
    if (!confirm(t("confirmReport"))) return;
    socket.emit("report");
    closePeer();
    inCall = false;
    endCall(t("reported"));
    $("report-after").classList.add("hidden");
  }
  $("report-btn").addEventListener("click", report);
  $("report-after").addEventListener("click", report);

  document.querySelectorAll("[data-rate]").forEach((b) =>
    b.addEventListener("click", () => {
      socket.emit("rate", b.dataset.rate === "up");
      b.classList.add("chosen");
      $("rate-box").classList.add("hidden");
      $("rate-thanks").classList.remove("hidden");
    })
  );

  $("again-btn").addEventListener("click", async () => {
    if (!joinInfo || (await ensureMic()) !== true) return show("home");
    findPartner();
  });
  $("home-btn").addEventListener("click", () => show("home"));

  // ---------- suggestions ----------
  $("fb-toggle").addEventListener("click", () => {
    const box = $("fb-box");
    const open = box.classList.contains("hidden");
    box.classList.toggle("hidden", !open);
    $("fb-thanks").classList.add("hidden");
    $("fb-toggle").setAttribute("aria-expanded", String(open));
    if (open) $("fb-text").focus();
  });
  $("fb-send").addEventListener("click", () => {
    const text = $("fb-text").value.trim();
    $("fb-err").textContent = "";
    if (text.length < 3) return ($("fb-err").textContent = t("fbShort"));
    $("fb-send").disabled = true;
    socket.timeout(8000).emit("feedback", text, (err, res) => {
      $("fb-send").disabled = false;
      if (err || !res || !res.ok) {
        $("fb-err").textContent = res && res.error === "limit" ? t("fbLimit") : t("errConn");
        return;
      }
      $("fb-text").value = "";
      $("fb-box").classList.add("hidden");
      $("fb-toggle").setAttribute("aria-expanded", "false");
      $("fb-thanks").classList.remove("hidden");
    });
  });

  // ---------- server events ----------
  const ONLINE_MIN = 10;
  socket.on("online", (n) => {
    $("online-count").textContent = n;
    $("online-wrap").style.visibility = n >= ONLINE_MIN ? "visible" : "hidden";
  });
  socket.on("banned", ({ hours }) => {
    closePeer();
    inCall = false;
    $("banned-sub").textContent = T[lang].bannedSub(hours);
    show("banned");
  });
  socket.on("disconnect", () => {
    if (inCall) endCall(t("errConn"));
  });

  $("lang-btn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    store.set("lang", lang);
    applyLang();
  });

  applyLang();

  // Lets phones install the site as an app (no offline caching)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
})();
