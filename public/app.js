(() => {
  "use strict";

  // ---------- text ----------
  const T = {
    ar: {
      brand: "ممارسة إنقليزي", online: "متصل الحين",
      heroTitle: "تكلّم إنجليزي مع شخص يتعلم مثلك",
      heroSub: "مكالمة صوتية مع شخص عشوائي. مجانية، بدون تسجيل.",
      name: "اسمك", namePh: "مثلًا: محمد", iam: "أنا", man: "رجل", woman: "امرأة",
      talkWith: "أتكلم مع", anyone: "أي أحد", sameOnly: "نفس الجنس فقط",
      level: "مستواي", lvlAny: "أي مستوى", lvlBeg: "مبتدئ", lvlInt: "متوسط", lvlAdv: "متقدم",
      topic: "الموضوع", tAny: "أي شي", tDaily: "الحياة اليومية", tTravel: "السفر",
      tWork: "الشغل والمقابلات", tMovies: "أفلام ومسلسلات", tFood: "الأكل", tDreams: "أحلام وطموحات",
      adult: "عمري 18 سنة أو أكثر، وبكون محترم.", start: "ابدأ مكالمة",
      privacy: "المكالمات صوت فقط ولا تُسجّل. اسمك الأول بس هو اللي يظهر.",
      searching: "ندوّر لك على أحد...", waitHint: "لو طوّل الانتظار، جرّب \"أي مستوى\" أو \"أي أحد\".",
      wordOfDay: "كلمة اليوم", cancel: "إلغاء",
      connecting: "جاري الاتصال...", live: "متصل", askThis: "اسأل أو جاوب", newQ: "سؤال جديد",
      mute: "كتم", unmute: "تشغيل", next: "التالي", end: "إنهاء", report: "إبلاغ عن هذا الشخص",
      callEnded: "انتهت المكالمة", partnerLeft: "الطرف الثاني طلع من المكالمة.",
      howWas: "كيف كانت المكالمة؟", thanks: "شكرًا على رأيك!",
      again: "كلّم شخص جديد", home: "الصفحة الرئيسية", reportAfter: "صار شي سيء؟ بلّغ عنه",
      reported: "تم الإبلاغ. شكرًا لأنك تساعدنا نخلي المكان محترم.",
      confirmReport: "متأكد تبي تبلّغ عن هذا الشخص؟ بتنتهي المكالمة.",
      bannedTitle: "تم إيقافك مؤقتًا", bannedSub: (h) => `وصلتنا بلاغات عن حسابك. تقدر ترجع بعد ${h} ساعة.`,
      timeUp: "خلص وقت المكالمة.",
      errName: "اكتب اسمك.", errGender: "اختر رجل أو امرأة.", errAdult: "لازم تأكد إن عمرك 18 أو أكثر.",
      errMic: "ما قدرنا نشغّل المايك. حدّث الصفحة واضغط ابدأ مكالمة واختر السماح. لو ما زبط: الإعدادات ← التطبيقات ← Safari ← الميكروفون ← اسأل أو سماح.",
      errConn: "انقطع الاتصال بالسيرفر. جاري المحاولة...",
      langBtn: "English", title: "ممارسة إنقليزي | تكلّم إنجليزي مع ناس حقيقيين",
    },
    en: {
      brand: "Practice English", online: "online now",
      heroTitle: "Speak English with someone learning like you",
      heroSub: "A voice call with a random person. Free, no sign-up.",
      name: "Your name", namePh: "e.g. Mohammed", iam: "I am", man: "A man", woman: "A woman",
      talkWith: "Talk with", anyone: "Anyone", sameOnly: "Same gender only",
      level: "My level", lvlAny: "Any", lvlBeg: "Beginner", lvlInt: "Intermediate", lvlAdv: "Advanced",
      topic: "Topic", tAny: "Anything", tDaily: "Daily life", tTravel: "Travel",
      tWork: "Work & interviews", tMovies: "Movies & shows", tFood: "Food", tDreams: "Dreams & goals",
      adult: "I'm 18 or older, and I'll be respectful.", start: "Start a call",
      privacy: "Calls are voice only and never recorded. Only your first name is shown.",
      searching: "Finding someone for you...", waitHint: "Taking long? Try \"Any\" level or \"Anyone\".",
      wordOfDay: "Word of the day", cancel: "Cancel",
      connecting: "Connecting...", live: "Connected", askThis: "Ask or answer", newQ: "New question",
      mute: "Mute", unmute: "Unmute", next: "Next", end: "End", report: "Report this person",
      callEnded: "Call ended", partnerLeft: "The other person left the call.",
      howWas: "How was the call?", thanks: "Thanks for the feedback!",
      again: "Talk to someone new", home: "Home", reportAfter: "Something bad happened? Report",
      reported: "Reported. Thanks for helping keep this place respectful.",
      confirmReport: "Report this person? The call will end.",
      bannedTitle: "You're temporarily blocked", bannedSub: (h) => `We received reports about you. You can come back in ${h} hours.`,
      timeUp: "Call time is up.",
      errName: "Enter your name.", errGender: "Choose man or woman.", errAdult: "Please confirm you're 18 or older.",
      errMic: "We couldn't turn on your microphone. Reload, tap Start a call and choose Allow. On iPhone: Settings > Apps > Safari > Microphone > Ask or Allow.",
      errConn: "Lost connection to the server. Retrying...",
      langBtn: "العربية", title: "Practice English | Talk with real people",
    },
  };

  const QUESTIONS = {
    daily: [
      "What does a normal day look like for you?",
      "What's the best thing that happened to you this week?",
      "Are you a morning person or a night person? Why?",
      "What do you usually do on weekends?",
      "What's a small habit that makes your day better?",
      "Describe your city to someone who has never been there.",
      "What app do you use the most, and why?",
      "What's something you want to learn this year?",
    ],
    travel: [
      "What's the best place you've ever visited?",
      "If you could travel anywhere tomorrow, where would you go?",
      "Do you prefer beaches, mountains, or big cities?",
      "Tell me about a funny or strange travel experience.",
      "What should a tourist do first when visiting your country?",
      "Do you like planning trips or being spontaneous?",
      "What's one thing you always pack?",
      "Which country's food would you travel for?",
    ],
    work: [
      "Tell me about yourself in one minute.",
      "What do you study or do for work?",
      "What's your dream job, and why?",
      "What's your biggest strength? Give an example.",
      "Describe a challenge you faced and how you solved it.",
      "Where do you see yourself in five years?",
      "Do you prefer working alone or in a team?",
      "What would make you leave a job?",
    ],
    movies: [
      "What's a movie or series you could watch again and again?",
      "What are you watching these days?",
      "Describe a movie without saying its name. Can I guess it?",
      "Do you watch with English subtitles, Arabic subtitles, or none?",
      "Who is your favorite character ever, and why?",
      "What's a show everyone loves but you don't?",
      "Cinema or home? Why?",
      "If your life was a movie, what genre would it be?",
    ],
    food: [
      "What's your favorite dish, and how is it made?",
      "What's the best restaurant in your city?",
      "Can you cook? What's your best dish?",
      "What food from another country do you love?",
      "Describe a traditional meal from your country.",
      "Sweet or salty? Coffee or tea?",
      "What's the strangest food you've ever tried?",
      "What would your last meal be?",
    ],
    dreams: [
      "What's one goal you want to reach this year?",
      "If money wasn't a problem, what would you do every day?",
      "Who inspires you, and why?",
      "What's something you're proud of?",
      "Why are you learning English?",
      "What advice would you give your younger self?",
      "What skill do you wish you had?",
      "Describe your perfect life in ten years.",
    ],
  };
  QUESTIONS.any = Object.values(QUESTIONS).flat();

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
  }

  function show(name) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $("screen-" + name).classList.add("active");
    window.scrollTo(0, 0);
  }

  // Same seed on both sides -> same question order
  function seeded(seed) {
    return () => {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(list, seed) {
    const a = list.slice(), rnd = seeded(seed);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- state ----------
  const socket = io({ transports: ["websocket", "polling"] });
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
  let questions = [];
  let qIndex = 0;

  fetch("/config").then((r) => r.json()).then((c) => { config = c; }).catch(() => {});

  // ---------- form ----------
  const form = $("join-form");
  // Restore saved choices
  $("name").value = store.get("name") || "";
  ["gender", "pref", "level"].forEach((n) => {
    const v = store.get(n);
    const el = v && form.querySelector(`input[name="${n}"][value="${v}"]`);
    if (el) el.checked = true;
  });
  const savedTopic = store.get("topic");
  if (savedTopic) $("topic").value = savedTopic;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("form-error");
    const name = $("name").value.trim();
    const gender = form.querySelector('input[name="gender"]:checked')?.value;
    const pref = form.querySelector('input[name="pref"]:checked')?.value || "any";
    const level = form.querySelector('input[name="level"]:checked')?.value || "any";
    const topic = $("topic").value;
    const adult = $("adult").checked;

    if (!name) return (err.textContent = t("errName"));
    if (!gender) return (err.textContent = t("errGender"));
    if (!adult) return (err.textContent = t("errAdult"));
    err.textContent = "";

    const mic = await ensureMic();
    if (mic !== true) return (err.textContent = t("errMic") + (mic ? ` (${mic})` : ""));

    store.set("name", name); store.set("gender", gender); store.set("pref", pref);
    store.set("level", level); store.set("topic", topic);
    joinInfo = { name, gender, pref, level, topic, adult: true };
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
  socket.on("matched", async ({ partnerName, initiator, topic, seed }) => {
    inCall = true;
    connected = false;
    $("partner-name").textContent = partnerName;
    $("partner-initial").textContent = (partnerName[0] || "?").toUpperCase();
    $("call-status").textContent = t("connecting");
    $("call-status").classList.remove("live");
    $("timer").textContent = "00:00";
    questions = shuffled(QUESTIONS[topic] || QUESTIONS.any, seed);
    qIndex = 0;
    $("question").textContent = questions[0];
    show("call");
    if (navigator.vibrate) navigator.vibrate(80);

    createPeer();
    if (initiator) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("signal", { sdp: pc.localDescription });
    }
  });

  function createPeer() {
    closePeer();
    pendingCandidates = [];
    pc = new RTCPeerConnection({ iceServers: config.iceServers });
    localStream.getTracks().forEach((tr) => pc.addTrack(tr, localStream));

    pc.ontrack = (ev) => {
      const audio = $("remote-audio");
      audio.srcObject = ev.streams[0];
      audio.play().catch(() => {});
    };
    pc.onicecandidate = (ev) => {
      if (ev.candidate) socket.emit("signal", { candidate: ev.candidate });
    };
    pc.onconnectionstatechange = () => {
      if (!pc) return;
      if (pc.connectionState === "connected" && !connected) {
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
    btn.querySelector(".ico").textContent = m ? "🔇" : "🎙️";
    btn.querySelector("[data-i18n]").textContent = m ? t("unmute") : t("mute");
  }

  $("mute-btn").addEventListener("click", () => setMuted(!muted));

  $("new-q").addEventListener("click", () => {
    qIndex = (qIndex + 1) % questions.length;
    $("question").textContent = questions[qIndex];
    socket.emit("question", qIndex);
  });
  socket.on("question", (i) => {
    qIndex = i % questions.length;
    $("question").textContent = questions[qIndex];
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

  // ---------- server events ----------
  socket.on("online", (n) => { $("online-count").textContent = n; });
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
})();
