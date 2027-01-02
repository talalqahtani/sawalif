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
      connecting: "جاري الاتصال...", live: "متصل", help: "افزع لي، ما عندي شي أقوله", hide: "إخفاء", topicsTitle: "وش تبي تسولف عنه؟", topicsSub: "اختار موضوع ويطلع لك سؤال تسأله", random: "اختار لي أي موضوع", topicsBack: "المواضيع", ask: "اسأله", nextQ: "سؤال ثاني", tr: "ترجمة", trTitle: "ترجمة", trSub: "اكتب بالعربي ونترجمها لك بالإنجليزي", trPh: "اكتب هنا...", trWait: "جاري الترجمة...", trErr: "الترجمة مو متاحة الحين، جرّب بعد شوي", sentLabel: "أرسلتها",
      mute: "كتم", unmute: "تشغيل", next: "التالي", end: "إنهاء", report: "إبلاغ عن هذا الشخص",
      callEnded: "انتهت المكالمة", partnerLeft: "الطرف الثاني طلع من المكالمة.",
      howWas: "كيف كانت المكالمة؟", thanks: "شكرًا على رأيك!",
      again: "كلّم شخص جديد", home: "الصفحة الرئيسية", reportAfter: "صار شي سيء؟ بلّغ عنه",
      reported: "تم الإبلاغ. شكرًا لأنك تساعدنا نخلي المكان محترم.",
      confirmReport: "متأكد تبي تبلّغ عن هذا الشخص؟ بتنتهي المكالمة.",
      bannedTitle: "تم إيقافك مؤقتًا", bannedSub: (h) => `وصلتنا بلاغات عن حسابك. تقدر ترجع بعد ${h} ساعة.`,
      timeUp: "خلص وقت المكالمة.",
      errName: "اكتب اسمك.", errGender: "اختر رجل أو امرأة.", errAdult: "لازم تضغط على مربع العمر والالتزام عشان تكمل.", errLevel: "اختر مستواك.", errPref: "اختر مع مين تبي تسولف.", peak: "🕘 أكثر وقت يكون فيه ناس: 9:00 – 11:00 م", tgJoin: "وانضم لقناة التليجرام للتذكير 🔔", tgTap: "اضغط هنا",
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
      connecting: "Connecting...", live: "Connected", help: "Help, I don't know what to say", hide: "Hide", topicsTitle: "What do you want to talk about?", topicsSub: "Pick a topic and get a question to ask", random: "Pick any topic for me", topicsBack: "Topics", ask: "Ask them", nextQ: "Another question", tr: "Translate", trTitle: "Translate", trSub: "Type in Arabic and get it in English", trPh: "Type here...", trWait: "Translating...", trErr: "Translation isn't available right now, try again soon", sentLabel: "Sent",
      mute: "Mute", unmute: "Unmute", next: "Next", end: "End", report: "Report this person",
      callEnded: "Call ended", partnerLeft: "The other person left the call.",
      howWas: "How was the call?", thanks: "Thanks for the feedback!",
      again: "Talk to someone new", home: "Home", reportAfter: "Something bad happened? Report",
      reported: "Reported. Thanks for helping keep this place respectful.",
      confirmReport: "Report this person? The call will end.",
      bannedTitle: "You're temporarily blocked", bannedSub: (h) => `We received reports about you. You can come back in ${h} hours.`,
      timeUp: "Call time is up.",
      errName: "Enter your name.", errGender: "Choose man or woman.", errAdult: "Please tick the age and respect box to continue.", errLevel: "Choose your level.", errPref: "Choose who you want to talk with.", peak: "🕘 Busiest time: 9:00 – 11:00 PM (Saudi time)", tgJoin: "Join our Telegram channel for reminders 🔔", tgTap: "Tap here",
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
  // Nothing is pre-selected: the person picks every option each time

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("form-error");
    const gender = form.querySelector('input[name="gender"]:checked')?.value;
    const pref = form.querySelector('input[name="pref"]:checked')?.value;
    const level = form.querySelector('input[name="level"]:checked')?.value;
    const adult = $("adult").checked;

    if (!gender) return (err.textContent = t("errGender"));
    if (!pref) return (err.textContent = t("errPref"));
    if (!level) return (err.textContent = t("errLevel"));
    if (!adult) return (err.textContent = t("errAdult"));
    err.textContent = "";

    const mic = await ensureMic();
    if (mic !== true) return (err.textContent = t("errMic") + (mic ? ` (${mic})` : ""));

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
    resetHelp();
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
    if (typeof resetHelp === "function") resetHelp();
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

  let partnerName = "";
  let partnerLevel = "";

  function showPartner() {
    $("partner-name").textContent = partnerName || t("partner");
    const lv = partnerLevel === "beginner" ? t("lvlBeg") : partnerLevel === "intermediate" ? t("lvlInt") : "";
    $("partner-level").textContent = lv ? " · " + lv : "";
  }

  // ---------- "help me" topics + questions (private to each person) ----------
  // Icons: Lucide (ISC license)
  const ICONS = {"building-2": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10 12h4\" /><path d=\"M10 8h4\" /><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" /></svg>", "utensils": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" /></svg>", "plane": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" /></svg>", "briefcase": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" /></svg>", "trophy": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" /></svg>", "clapperboard": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m12.296 3.464 3.02 3.956\" /><path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /><path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /><path d=\"m6.18 5.276 3.1 3.899\" /></svg>", "sun": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"4\" /><path d=\"M12 2v2\" /><path d=\"M12 20v2\" /><path d=\"m4.93 4.93 1.41 1.41\" /><path d=\"m17.66 17.66 1.41 1.41\" /><path d=\"M2 12h2\" /><path d=\"M20 12h2\" /><path d=\"m6.34 17.66-1.41 1.41\" /><path d=\"m19.07 4.93-1.41 1.41\" /></svg>", "tree-palm": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\" /><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\" /><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\" /><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\" /></svg>", "languages": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m5 8 6 6\" /><path d=\"m4 14 6-6 2-3\" /><path d=\"M2 5h12\" /><path d=\"M7 2h1\" /><path d=\"m22 22-5-10-5 10\" /><path d=\"M14 18h6\" /></svg>", "gamepad-2": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\" /></svg>", "smartphone": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /><path d=\"M12 18h.01\" /></svg>", "ferris-wheel": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"2\" /><path d=\"M12 2v4\" /><path d=\"m6.8 15-3.5 2\" /><path d=\"m20.7 7-3.5 2\" /><path d=\"M6.8 9 3.3 7\" /><path d=\"m20.7 17-3.5-2\" /><path d=\"m9 22 3-8 3 8\" /><path d=\"M8 22h8\" /><path d=\"M18 18.7a9 9 0 1 0-12 0\" /></svg>"};
  const ICON_SM = {"building-2": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10 12h4\" /><path d=\"M10 8h4\" /><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" /></svg>", "utensils": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" /></svg>", "plane": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" /></svg>", "briefcase": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" /></svg>", "trophy": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" /></svg>", "clapperboard": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m12.296 3.464 3.02 3.956\" /><path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /><path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /><path d=\"m6.18 5.276 3.1 3.899\" /></svg>", "sun": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"4\" /><path d=\"M12 2v2\" /><path d=\"M12 20v2\" /><path d=\"m4.93 4.93 1.41 1.41\" /><path d=\"m17.66 17.66 1.41 1.41\" /><path d=\"M2 12h2\" /><path d=\"M20 12h2\" /><path d=\"m6.34 17.66-1.41 1.41\" /><path d=\"m19.07 4.93-1.41 1.41\" /></svg>", "tree-palm": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\" /><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\" /><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\" /><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\" /></svg>", "languages": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m5 8 6 6\" /><path d=\"m4 14 6-6 2-3\" /><path d=\"M2 5h12\" /><path d=\"M7 2h1\" /><path d=\"m22 22-5-10-5 10\" /><path d=\"M14 18h6\" /></svg>", "gamepad-2": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\" /></svg>", "smartphone": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /><path d=\"M12 18h.01\" /></svg>", "ferris-wheel": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"2\" /><path d=\"M12 2v4\" /><path d=\"m6.8 15-3.5 2\" /><path d=\"m20.7 7-3.5 2\" /><path d=\"M6.8 9 3.3 7\" /><path d=\"m20.7 17-3.5-2\" /><path d=\"m9 22 3-8 3 8\" /><path d=\"M8 22h8\" /><path d=\"M18 18.7a9 9 0 1 0-12 0\" /></svg>"};
  const TOPICS = [
    { i: "building-2", ar: "مدينتك", en: "Your city", q: [
      ["Where are you from?", "من وين إنت؟"], ["What do you like about it?", "وش يعجبك فيها؟"],
      ["What should I visit there?", "وش أزور فيها؟"], ["Would you live somewhere else?", "تسكن في مكان ثاني لو تقدر؟"]] },
    { i: "utensils", ar: "الأكل", en: "Food", q: [
      ["What's your favorite food?", "وش أكلتك المفضلة؟"], ["Can you cook it?", "تعرف تطبخها؟"],
      ["What's the best restaurant you know?", "وش أحلى مطعم تعرفه؟"], ["What food do you hate?", "وش أكلة ما تحبها؟"]] },
    { i: "plane", ar: "السفر", en: "Travel", q: [
      ["Do you like traveling?", "تحب السفر؟"], ["What's the best place you visited?", "وش أحلى مكان زرته؟"],
      ["Why did you like it?", "ليش عجبك؟"], ["Where do you want to go next?", "وين تبي تسافر بعدين؟"]] },
    { i: "briefcase", ar: "الشغل", en: "Work", q: [
      ["Do you work or study?", "تشتغل ولا تدرس؟"], ["What do you do exactly?", "وش تسوي بالضبط؟"],
      ["Do you like it?", "تحبه؟"], ["What's your dream job?", "وش شغلة أحلامك؟"]] },
    { i: "trophy", ar: "الرياضة", en: "Sports", q: [
      ["Do you like sports?", "تحب الرياضة؟"], ["Which team do you support?", "وش فريقك؟"],
      ["Do you play any sport?", "تلعب رياضة؟"], ["Who is your favorite player?", "مين لاعبك المفضل؟"]] },
    { i: "clapperboard", ar: "الأفلام", en: "Movies", q: [
      ["Do you watch movies or series?", "تتابع أفلام أو مسلسلات؟"], ["What's the last one you watched?", "وش آخر شي تابعته؟"],
      ["Was it good? Why?", "كان حلو؟ ليش؟"], ["What should I watch?", "وش تنصحني أتابع؟"]] },
    { i: "sun", ar: "يومك", en: "Your day", q: [
      ["How was your day?", "كيف كان يومك؟"], ["What did you do today?", "وش سويت اليوم؟"],
      ["What's the best part of your day?", "وش أحلى وقت في يومك؟"], ["What will you do tomorrow?", "وش بتسوي بكرة؟"]] },
    { i: "tree-palm", ar: "الويكند", en: "Weekends", q: [
      ["What do you do on weekends?", "وش تسوي في الويكند؟"], ["Do you go out or stay home?", "تطلع ولا تجلس في البيت؟"],
      ["Who do you spend it with?", "مع مين تقضيه؟"], ["What's your perfect weekend?", "وش الويكند المثالي عندك؟"]] },
    { i: "languages", ar: "الإنجليزي", en: "English", q: [
      ["Why are you learning English?", "ليش تتعلم إنجليزي؟"], ["How long have you been learning?", "من متى تتعلم؟"],
      ["What's the hardest part for you?", "وش أصعب شي عليك فيه؟"], ["How do you practice?", "كيف تتدرب؟"]] },
    { i: "gamepad-2", ar: "الهوايات", en: "Hobbies", q: [
      ["What do you do in your free time?", "وش تسوي في وقت فراغك؟"], ["How did you start it?", "كيف بديت فيها؟"],
      ["How often do you do it?", "كم مرة تسويها؟"], ["What hobby do you want to try?", "وش هواية تبي تجربها؟"]] },
    { i: "smartphone", ar: "الجوال", en: "Phones", q: [
      ["What app do you use the most?", "وش أكثر تطبيق تستخدمه؟"], ["Why do you like it?", "ليش تحبه؟"],
      ["How many hours do you use your phone?", "كم ساعة تستخدم جوالك؟"], ["Could you live without it?", "تقدر تعيش بدونه؟"]] },
    { i: "ferris-wheel", ar: "موسم الرياض", en: "Riyadh Season", q: [
      ["Have you been to Riyadh Season?", "رحت موسم الرياض؟"], ["What did you like there?", "وش عجبك فيه؟"],
      ["Who did you go with?", "مع مين رحت؟"], ["What would you add to it?", "وش تضيف له لو بيدك؟"]] },
  ];
  let curT = -1, curQ = 0;
  const track = (kind) => socket.emit("qcard", kind);

  function openSheet(id) {
    $("sheet-bg").classList.remove("hidden");
    $(id).classList.remove("hidden");
    fitSheet();
  }
  function closeSheets() {
    $("sheet-bg").classList.add("hidden");
    $("topics-sheet").classList.add("hidden");
    $("tr-sheet").classList.add("hidden");
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  $("sheet-bg").addEventListener("click", closeSheets);
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeSheets));
  // Keep the open sheet above the phone keyboard
  function fitSheet() {
    const vv = window.visualViewport;
    const off = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
    document.querySelectorAll(".sheet").forEach((s) => { s.style.bottom = (8 + off) + "px"; });
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitSheet);
    window.visualViewport.addEventListener("scroll", fitSheet);
  }

  function buildTopics() {
    const grid = $("topics-grid");
    grid.textContent = "";
    TOPICS.forEach((tp, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tile";
      b.innerHTML = ICONS[tp.i];
      const s = document.createElement("span");
      s.textContent = lang === "ar" ? tp.ar : tp.en;
      b.appendChild(s);
      b.addEventListener("click", () => { pickTopic(i); track("topic"); });
      grid.appendChild(b);
    });
  }
  buildTopics();

  function renderQ() {
    const tp = TOPICS[curT];
    if (!tp) return;
    const [en, ar] = tp.q[curQ];
    const pill = $("q-topic");
    pill.innerHTML = ICON_SM[tp.i];
    const s = document.createElement("span");
    s.textContent = lang === "ar" ? tp.ar : tp.en;
    pill.appendChild(s);
    $("q-en").textContent = en;
    $("q-ar").textContent = lang === "ar" ? ar : "";
    const card = $("qcard");
    card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
  }
  function setHelpOpen(open) {
    $("qcard").classList.toggle("hidden", !open);
    const b = $("help-btn");
    b.classList.toggle("on", open);
    b.textContent = open ? t("hide") : t("help");
  }
  function pickTopic(i) {
    curT = i; curQ = 0;
    closeSheets();
    renderQ();
    setHelpOpen(true);
  }
  $("help-btn").addEventListener("click", () => {
    if ($("help-btn").classList.contains("on")) { setHelpOpen(false); return; }
    openSheet("topics-sheet");
    track("open");
  });
  $("topic-random").addEventListener("click", () => {
    pickTopic(Math.floor(Math.random() * TOPICS.length));
    track("topic");
  });
  $("q-back").addEventListener("click", () => openSheet("topics-sheet"));
  $("q-next").addEventListener("click", () => {
    if (curQ < 3) curQ++;
    else { curT = (curT + 1) % TOPICS.length; curQ = 0; }
    renderQ();
    track("more");
  });
  function resetHelp() {
    closeSheets();
    setHelpOpen(false);
    curT = -1; curQ = 0;
    $("tr-in").value = "";
    $("tr-out").classList.add("hidden");
  }

  // ---------- translate (Arabic <-> English) ----------
  const trCache = new Map();
  let trTimer = null, trSeq = 0, trCounted = false;
  // Pick the most trusted result (some community entries are odd), and drop notes like "(US)"
  function bestMatch(j) {
    let best = j.responseData && j.responseData.translatedText;
    const ms = (j.matches || []).filter((m) => m.translation && Number(m.match) >= 0.8 && Number(m.quality) > 0);
    ms.sort((x, y) => Number(y.quality) - Number(x.quality) || Number(y.match) - Number(x.match));
    if (ms.length && (!j.responseData || Number(ms[0].quality) >= 50)) best = ms[0].translation;
    return String(best || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
  }
  async function translateText(q) {
    const ar = /[\u0600-\u06FF]/.test(q);
    const pair = ar ? "ar|en" : "en|ar";
    const key = pair + "|" + q;
    if (trCache.has(key)) return trCache.get(key);
    const bad = (s) => !s || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(s);
    let out = "";
    try {
      // Free service, called from the user's own phone (each phone has its own daily limit)
      const r = await fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q) + "&langpair=" + pair, { signal: AbortSignal.timeout(7000) });
      const j = await r.json();
      if (!j.quotaFinished && j.responseStatus == 200) out = bestMatch(j);
    } catch (e) {}
    if (bad(out)) {
      out = "";
      try {
        // Backup through our server
        const r = await fetch("/translate?q=" + encodeURIComponent(q) + "&pair=" + pair, { signal: AbortSignal.timeout(8000) });
        if (r.ok) out = (await r.json()).text || "";
      } catch (e) {}
    }
    if (bad(out)) throw new Error("tr");
    trCache.set(key, out);
    return out;
  }
  function runTranslate() {
    const q = $("tr-in").value.trim();
    const box = $("tr-out");
    if (!q) { box.classList.add("hidden"); return; }
    const seq = ++trSeq;
    box.classList.remove("hidden", "err");
    box.classList.add("wait");
    box.textContent = t("trWait");
    translateText(q).then((txt) => {
      if (seq !== trSeq) return;
      box.classList.remove("wait");
      box.textContent = txt;
      if (!trCounted) { trCounted = true; track("tr"); }
    }).catch(() => {
      if (seq !== trSeq) return;
      box.classList.remove("wait");
      box.classList.add("err");
      box.textContent = t("trErr");
    });
  }
  $("tr-in").addEventListener("input", () => { clearTimeout(trTimer); trTimer = setTimeout(runTranslate, 700); });
  $("tr-in").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(trTimer); runTranslate(); } });
  $("tr-btn").addEventListener("click", () => {
    trCounted = false;
    openSheet("tr-sheet");
    setTimeout(() => $("tr-in").focus(), 50);
  });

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
    buildTopics();
    if (curT >= 0) renderQ();
    setHelpOpen($("help-btn").classList.contains("on"));
  });

  applyLang();

  // Lets phones install the site as an app (no offline caching)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
})();
