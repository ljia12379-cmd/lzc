(function () {
  "use strict";

  const STORAGE_KEYS = {
    overrides: "lzc14_overrides_v1",
    mood: "lzc14_mood_v1",
    boosts: "lzc14_boosts_v1",
    customHobbies: "lzc14_custom_hobbies_v1",
    wishes: "lzc14_wishes_v1",
    opened: "lzc14_opened_envelopes_v1"
  };

  const ICON_SVGS = {
    gamepad:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="14" width="36" height="22" rx="10"/><line x1="16" y1="21" x2="16" y2="29"/><line x1="12" y1="25" x2="20" y2="25"/><circle cx="32" cy="22" r="2" fill="currentColor"/><circle cx="36" cy="27" r="2" fill="currentColor"/></svg>',
    vinyl:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="6"/><path d="M24 12a12 12 0 0 1 12 12"/><path d="M24 36a12 12 0 0 1-12-12"/><circle cx="24" cy="24" r="1.5" fill="currentColor"/></svg>',
    arc:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="24" cy="24" r="17"/><path d="M7 24h34"/><path d="M24 7v34"/><path d="M12 12c6 6 6 18 0 24"/><path d="M36 12c-6 6-6 18 0 24"/></svg>',
    prism:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><polygon points="24 7 41 37 7 37"/><line x1="24" y1="7" x2="24" y2="37"/><line x1="15.5" y1="22" x2="32.5" y2="22"/></svg>',
    compass:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><circle cx="24" cy="24" r="17"/><polygon points="29 19 26 26 19 29 22 22 29 19" fill="currentColor"/></svg>',
    spark:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><polygon points="24 7 29 19 41 24 29 29 24 41 19 29 7 24 19 19 24 7"/></svg>'
  };

  function safeReadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode errors gracefully
    }
  }

  const baseConfig = window.LZC_BIRTHDAY_CONFIG || {};
  const state = {
    config: mergeConfig(baseConfig, safeReadJSON(STORAGE_KEYS.overrides, {})),
    candlesLit: Array(14).fill(true),
    soundEnabled: true,
    micActive: false,
    micStream: null,
    micRaf: 0,
    isPointerSwiping: false,
    swipeDidExtinguish: false,
    swipeStartIndex: -1,
    selectedYear: 14,
    selectedMood: safeReadJSON(STORAGE_KEYS.mood, null),
    activeCategory: "全部",
    activeInterestId: null,
    boosts: safeReadJSON(STORAGE_KEYS.boosts, {}),
    customHobbies: safeReadJSON(STORAGE_KEYS.customHobbies, []),
    wishes: safeReadJSON(STORAGE_KEYS.wishes, []),
    openedEnvelopes: safeReadJSON(STORAGE_KEYS.opened, []),
    secretUnlocked: false,
    fortuneIndex: 0
  };

  if (!state.selectedMood) {
    state.selectedMood = (state.config.moodStamps && state.config.moodStamps[0]) || "今天我最大";
  }

  function mergeConfig(base, overrides) {
    return Object.assign({}, base, overrides || {});
  }

  function getAllInterests() {
    return (state.config.interests || []).concat(state.customHobbies || []);
  }

  /* ========================================================================
     Web Audio Synthesizer (Zero External Audio Dependencies)
     ======================================================================== */
  let audioCtx = null;

  function getAudioContext() {
    if (!state.soundEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  // Gentle pentatonic chime ascending with each candle extinguished
  const PENTATONIC = [
    261.63, 293.66, 329.63, 392.0, 440.0,
    523.25, 587.33, 659.25, 783.99, 880.0,
    1046.5, 1174.66, 1318.51, 1567.98
  ];

  function playCandleNote(index, relit) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = relit ? "triangle" : "sine";
    const freq = PENTATONIC[index % PENTATONIC.length];
    osc.frequency.setValueAtTime(relit ? freq * 0.85 : freq, now);
    if (!relit) {
      osc.frequency.exponentialRampToValueAtTime(freq * 1.04, now + 0.14);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  function playCelebrationChime() {
    const ctx = getAudioContext();
    if (!ctx) return;
    // Short uplifting birthday motif: C5 C5 D5 C5 F5 E5
    const notes = [
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 523.25, t: 0.18, d: 0.16 },
      { f: 587.33, t: 0.36, d: 0.28 },
      { f: 523.25, t: 0.66, d: 0.28 },
      { f: 698.46, t: 0.96, d: 0.28 },
      { f: 659.25, t: 1.26, d: 0.56 }
    ];
    const now = ctx.currentTime;
    notes.forEach(function (n) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.03);
    });
  }

  function playPaperFlipSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.11);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  /* ========================================================================
     Bounded Geometric Paper-Punch Confetti Celebration (Respects Reduced Motion)
     ======================================================================== */
  const confettiCanvas = document.getElementById("confetti-canvas");
  let confettiParticles = [];
  let confettiRaf = 0;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function launchConfettiBurst() {
    if (!confettiCanvas || prefersReducedMotion()) return;
    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    confettiCanvas.width = w * dpr;
    confettiCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#1545B8", "#F59E0B", "#EA580C", "#F6F2E8", "#0F338E"];
    confettiParticles = [];
    for (let i = 0; i < 84; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 6 + Math.random() * 10;
      confettiParticles.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * 0.62,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        shape: i % 3,
        color: colors[i % colors.length],
        life: 1
      });
    }

    if (confettiRaf) cancelAnimationFrame(confettiRaf);

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (let i = 0; i < confettiParticles.length; i++) {
        const p = confettiParticles[i];
        if (p.life <= 0) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.011;
        if (p.y > h + 30 || p.life <= 0) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.55);
          ctx.lineTo(p.size * 0.5, p.size * 0.45);
          ctx.lineTo(-p.size * 0.5, p.size * 0.45);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive > 0) {
        confettiRaf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        confettiRaf = 0;
      }
    }

    confettiRaf = requestAnimationFrame(frame);
  }

  /* ========================================================================
     Render Core Text from Config
     ======================================================================== */
  function renderConfigBindings() {
    const c = state.config;
    const upperName = String(c.recipientName || "lzc").toUpperCase();
    const rawName = String(c.recipientName || "lzc");

    document.title = upperName + " · 14 岁生日快乐 | 十四岁手账蓝本";
    setText("edge-top-left", "EDITION NO. 14 · " + upperName + " PERSONAL BINDER");
    setText("edge-bottom-left", "HAPPY 14TH BIRTHDAY " + upperName);
    setText("spine-label", upperName + " · VOL.14");
    setText("brand-word", upperName + " · 14");
    setText("hero-name-display", upperName);
    setText("hero-lead-display", c.heroSubtitle);
    setText("issue-code-display", c.issueCode || "NO. 014");
    setText("age-specimen-display", String(c.age || 14));
    setText("specimen-recipient", "致十四岁的 " + rawName);
    setText("dossier-card-name", rawName + " · 第十四卷");
    setText("ledger-name", rawName);
    setText("ledger-date", c.birthdayDateLabel || "十四岁纪念日");
    setText("ledger-motto", c.motto || "");
    setText("letter-signature", "—— " + (c.senderName || "送你这份礼物的朋友"));
    setText("pass-holder", upperName + " · 十四岁正式启程");
    setText("pass-secret-note", c.secretNote || "");
    setText("footer-brand", upperName + " · VOL.14 十四岁纪念特刊");

    // Render opening letter paragraphs safely via textContent
    const letterBox = document.getElementById("letter-paragraphs");
    if (letterBox) {
      letterBox.innerHTML = "";
      const paras = Array.isArray(c.openingLetter)
        ? c.openingLetter
        : String(c.openingLetter || "").split(/\n\s*\n/);
      paras.forEach(function (line) {
        const trimmed = String(line).trim();
        if (!trimmed) return;
        const p = document.createElement("p");
        p.textContent = trimmed;
        letterBox.appendChild(p);
      });
    }

    populateCustomizerForm();
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* ========================================================================
     14-Candle Celebration Ridge
     ======================================================================== */
  const candleRack = document.getElementById("candle-rack");

  function buildCandles() {
    if (!candleRack) return;
    candleRack.innerHTML = "";
    for (let i = 0; i < 14; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "candle-btn";
      btn.dataset.index = String(i);
      btn.dataset.lit = "true";
      btn.style.setProperty("--i", String(i));
      btn.setAttribute("aria-pressed", "true");
      const numStr = String(i + 1).padStart(2, "0");
      btn.setAttribute("aria-label", "第 " + (i + 1) + " 根生日蜡烛，当前已点亮，点击吹灭");

      btn.innerHTML =
        '<span class="candle-flame-slot" aria-hidden="true">' +
          '<svg class="flame-svg" viewBox="0 0 24 34" fill="none">' +
            '<path d="M12 2C12 2 21 12.5 21 21.5C21 27.3 17 32 12 32C7 32 3 27.3 3 21.5C3 12.5 12 2 12 2Z" fill="#EA580C"/>' +
            '<path d="M12 8C12 8 18 15.5 18 22C18 26.2 15.3 29.5 12 29.5C8.7 29.5 6 26.2 6 22C6 15.5 12 8 12 8Z" fill="#F59E0B"/>' +
            '<path d="M12 16C12 16 15.2 20.5 15.2 24C15.2 26.4 13.8 28 12 28C10.2 28 8.8 26.4 8.8 24C8.8 20.5 12 16 12 16Z" fill="#FFFBEB"/>' +
          '</svg>' +
          '<svg class="flame-ghost" viewBox="0 0 20 28" fill="none">' +
            '<path d="M10 2C10 2 17 10.5 17 17.5C17 22.1 13.9 25.5 10 25.5C6.1 25.5 3 22.1 3 17.5C3 10.5 10 2 10 2Z" stroke="rgba(246,242,232,0.48)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '</svg>' +
          '<svg class="smoke-wisp" viewBox="0 0 16 28" fill="none">' +
            '<path d="M8 26C5 20 11 16 8 10C6 6 9 3 10 1" stroke="rgba(246,242,232,0.75)" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>' +
        '</span>' +
        '<span class="candle-wick" aria-hidden="true"></span>' +
        '<span class="candle-stick" aria-hidden="true"></span>' +
        '<span class="candle-num tabular">' + numStr + '</span>';

      btn.addEventListener("click", function () {
        if (state.swipeDidExtinguish) {
          state.swipeDidExtinguish = false;
          return;
        }
        toggleSingleCandle(i);
      });

      btn.addEventListener("pointerdown", function (ev) {
        if (ev.button !== 0) return;
        state.isPointerSwiping = true;
        state.swipeDidExtinguish = false;
        state.swipeStartIndex = i;
      });

      btn.addEventListener("pointerenter", function (ev) {
        if (state.isPointerSwiping && ev.buttons === 1) {
          if (state.swipeStartIndex >= 0 && state.candlesLit[state.swipeStartIndex]) {
            setCandleLit(state.swipeStartIndex, false, true);
          }
          if (state.candlesLit[i]) {
            setCandleLit(i, false, true);
          }
          state.swipeDidExtinguish = true;
        }
      });

      candleRack.appendChild(btn);
    }

    // Pointer swipe across candles to blow them out in sequence
    window.addEventListener("pointerup", function () {
      state.isPointerSwiping = false;
      state.swipeStartIndex = -1;
    });
    candleRack.addEventListener("touchmove", function (ev) {
      if (!ev.touches || !ev.touches.length) return;
      const touch = ev.touches[0];
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      const btn = target && target.closest ? target.closest(".candle-btn") : null;
      if (btn) {
        const idx = Number(btn.dataset.index);
        if (!Number.isNaN(idx) && state.candlesLit[idx]) {
          setCandleLit(idx, false, true);
        }
      }
    }, { passive: true });

    updateCandleUI(false);
  }

  function toggleSingleCandle(index) {
    const next = !state.candlesLit[index];
    setCandleLit(index, next, true);
  }

  function setCandleLit(index, lit, withAudio) {
    if (state.candlesLit[index] === lit) return;
    state.candlesLit[index] = lit;
    const btn = candleRack && candleRack.children[index];
    if (btn) {
      btn.dataset.lit = String(lit);
      btn.setAttribute("aria-pressed", String(lit));
      btn.setAttribute(
        "aria-label",
        "第 " + (index + 1) + " 根生日蜡烛，" + (lit ? "当前已点亮，点击吹灭" : "已吹灭，点击重新点亮")
      );
      if (!lit) {
        btn.classList.remove("is-smoking");
        void btn.offsetWidth;
        btn.classList.add("is-smoking");
      } else {
        btn.classList.remove("is-smoking");
      }
    }
    if (withAudio) {
      playCandleNote(index, lit);
    }
    updateCandleUI(true);
  }

  function blowAllCandlesStaggered() {
    const litIndices = [];
    for (let i = 0; i < 14; i++) {
      if (state.candlesLit[i]) litIndices.push(i);
    }
    if (litIndices.length === 0) {
      relightAllCandles();
      return;
    }
    if (prefersReducedMotion()) {
      litIndices.forEach(function (idx) {
        setCandleLit(idx, false, false);
      });
      playCelebrationChime();
      return;
    }
    litIndices.forEach(function (idx, step) {
      window.setTimeout(function () {
        setCandleLit(idx, false, true);
      }, step * 48);
    });
  }

  function relightAllCandles() {
    for (let i = 0; i < 14; i++) {
      setCandleLit(i, true, false);
    }
    playCandleNote(7, true);
    updateCandleUI(false);
  }

  function updateCandleUI(triggerCelebrationIfDone) {
    const litCount = state.candlesLit.filter(Boolean).length;
    const allOut = litCount === 0;
    const wasDeparted = document.documentElement.dataset.daylight === "departed";

    document.documentElement.dataset.daylight = allOut ? "departed" : "vigil";
    setText("candle-counter", allOut ? "已吹灭 14 / 14 · 愿望封存" : "已点亮 " + litCount + " / 14");
    setText(
      "edge-bottom-right",
      allOut ? "ALL 14 CANDLES BLOWN · YEAR 14 LAUNCHED" : "LIT " + litCount + " / 14 CANDLES · BINDER EDITION"
    );
    setText(
      "ridge-status-text",
      allOut
        ? "14 根生日蜡烛已全部吹灭 — 愿十四岁明亮顺遂！"
        : litCount === 14
          ? "14 根生日蜡烛已点亮 — 点击单根、左右划过或一键吹灭许愿"
          : "还剩 " + litCount + " 根蜡烛在亮着 — 继续点击或一键全部吹灭"
    );
    setText("primary-blow-label", allOut ? "重新点亮 14 根蜡烛" : "一键吹灭 14 根蜡烛");
    setText("specimen-seal", allOut ? "14岁已启程" : "生日专属版");

    const banner = document.getElementById("celebration-banner");
    if (banner) banner.hidden = !allOut;

    if (allOut && !wasDeparted && triggerCelebrationIfDone) {
      stopMicBlow();
      unlockSecretEnvelope(false);
      playCelebrationChime();
      launchConfettiBurst();
    }
  }

  /* ========================================================================
     Optional Web Audio Microphone Breath Blow-Out
     ======================================================================== */
  const micBtn = document.getElementById("mic-blow-btn");
  const micMeter = document.getElementById("mic-meter");
  const micBarFill = document.getElementById("mic-bar-fill");

  function stopMicBlow() {
    state.micActive = false;
    if (state.micRaf) {
      cancelAnimationFrame(state.micRaf);
      state.micRaf = 0;
    }
    if (state.micStream) {
      state.micStream.getTracks().forEach(function (t) {
        t.stop();
      });
      state.micStream = null;
    }
    if (micBtn) micBtn.setAttribute("aria-pressed", "false");
    setText("mic-blow-label", "麦克风吹气");
    if (micMeter) micMeter.hidden = true;
    if (micBarFill) micBarFill.style.width = "0%";
  }

  async function toggleMicBlow() {
    if (state.micActive) {
      stopMicBlow();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setText("ridge-status-text", "当前浏览器暂不支持麦克风吹气，可直接点击蜡烛或划过熄灭。");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      state.micActive = true;
      state.micStream = stream;
      if (micBtn) micBtn.setAttribute("aria-pressed", "true");
      setText("mic-blow-label", "停止麦克风");
      if (micMeter) micMeter.hidden = false;

      const data = new Uint8Array(analyser.frequencyBinCount);
      let lastExtinguish = 0;

      function pollMic() {
        if (!state.micActive) {
          ctx.close().catch(function () {});
          return;
        }
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        const pct = Math.min(100, Math.round((avg / 75) * 100));
        if (micBarFill) micBarFill.style.width = pct + "%";

        const now = performance.now();
        if (avg > 44 && now - lastExtinguish > 130) {
          const nextLit = state.candlesLit.findIndex(Boolean);
          if (nextLit !== -1) {
            setCandleLit(nextLit, false, true);
            lastExtinguish = now;
          }
        }
        state.micRaf = requestAnimationFrame(pollMic);
      }

      state.micRaf = requestAnimationFrame(pollMic);
    } catch {
      stopMicBlow();
      setText("ridge-status-text", "未开启麦克风权限，也可以直接点击单根、划过或点「一键吹灭」！");
    }
  }

  /* ========================================================================
     Spread 2: 14-Year Milestone Ruler & Mood Stamps
     ======================================================================== */
  function buildMilestonesAndMoods() {
    const ruler = document.getElementById("milestone-ruler");
    const milestones = state.config.milestones || [];
    if (ruler) {
      ruler.innerHTML = "";
      milestones.forEach(function (m) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "year-tick tabular" + (m.year === 14 ? " year-tick--14" : "");
        btn.textContent = String(m.year);
        btn.setAttribute("aria-pressed", String(m.year === state.selectedYear));
        btn.setAttribute("aria-label", "查看第 " + m.year + " 岁成长刻度");
        btn.addEventListener("click", function () {
          state.selectedYear = m.year;
          playPaperFlipSound();
          updateMilestoneReadout();
        });
        ruler.appendChild(btn);
      });
    }
    updateMilestoneReadout();

    const moodPicker = document.getElementById("mood-picker");
    const stamps = state.config.moodStamps || [];
    if (moodPicker) {
      moodPicker.innerHTML = "";
      stamps.forEach(function (label) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mood-chip";
        btn.textContent = label;
        btn.setAttribute("aria-pressed", String(label === state.selectedMood));
        btn.addEventListener("click", function () {
          state.selectedMood = label;
          safeWriteJSON(STORAGE_KEYS.mood, label);
          playPaperFlipSound();
          updateMoodUI();
        });
        moodPicker.appendChild(btn);
      });
    }
    updateMoodUI();
  }

  function updateMilestoneReadout() {
    const ruler = document.getElementById("milestone-ruler");
    const milestones = state.config.milestones || [];
    const current =
      milestones.find(function (m) {
        return m.year === state.selectedYear;
      }) || milestones[milestones.length - 1];

    if (ruler) {
      Array.prototype.forEach.call(ruler.children, function (child, idx) {
        const y = idx + 1;
        child.setAttribute("aria-pressed", String(y === state.selectedYear));
      });
    }
    if (current) {
      setText("ruler-selected-year", "YEAR " + String(current.year).padStart(2, "0") + " / 14");
      setText("milestone-title", current.title);
      setText("milestone-note", current.note);
    }
  }

  function updateMoodUI() {
    setText("active-mood-stamp", "当前印章：" + state.selectedMood);
    const moodPicker = document.getElementById("mood-picker");
    if (!moodPicker) return;
    Array.prototype.forEach.call(moodPicker.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.textContent === state.selectedMood));
    });
  }

  /* ========================================================================
     Spread 3: Interests & Hobbies Specimen Archive
     ======================================================================== */
  const CATEGORIES = ["全部", "正在沉迷", "日常快乐", "14岁想试"];

  function buildInterestsArchive() {
    const filtersEl = document.getElementById("interest-filters");
    if (filtersEl) {
      filtersEl.innerHTML = "";
      CATEGORIES.forEach(function (cat) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-tab";
        btn.textContent = cat;
        btn.setAttribute("aria-pressed", String(cat === state.activeCategory));
        btn.addEventListener("click", function () {
          state.activeCategory = cat;
          playPaperFlipSound();
          renderInterestsList();
        });
        filtersEl.appendChild(btn);
      });
    }
    renderInterestsList();
  }

  function renderInterestsList() {
    const filtersEl = document.getElementById("interest-filters");
    if (filtersEl) {
      Array.prototype.forEach.call(filtersEl.children, function (btn) {
        btn.setAttribute("aria-pressed", String(btn.textContent === state.activeCategory));
      });
    }

    const all = getAllInterests();
    const filtered =
      state.activeCategory === "全部"
        ? all
        : all.filter(function (item) {
            return item.category === state.activeCategory;
          });

    if (
      !state.activeInterestId ||
      !filtered.some(function (it) {
        return it.id === state.activeInterestId;
      })
    ) {
      state.activeInterestId = filtered.length ? filtered[0].id : null;
    }

    const listEl = document.getElementById("specimen-list");
    if (listEl) {
      listEl.innerHTML = "";
      filtered.forEach(function (item) {
        const li = document.createElement("li");
        const row = document.createElement("button");
        row.type = "button";
        row.className = "specimen-row";
        row.setAttribute("aria-current", String(item.id === state.activeInterestId));

        const code = document.createElement("span");
        code.className = "specimen-row-code tabular";
        code.textContent = item.code || "SPEC";

        const title = document.createElement("span");
        title.className = "specimen-row-title";
        title.textContent = item.title;

        const cat = document.createElement("span");
        cat.className = "specimen-row-cat";
        cat.textContent = item.category;

        row.appendChild(code);
        row.appendChild(title);
        row.appendChild(cat);

        row.addEventListener("click", function () {
          state.activeInterestId = item.id;
          playPaperFlipSound();
          renderInterestsList();
        });

        li.appendChild(row);
        listEl.appendChild(li);
      });
    }

    renderFeaturedSpecimen(filtered);
  }

  function renderFeaturedSpecimen(filtered) {
    const item = filtered.find(function (it) {
      return it.id === state.activeInterestId;
    });
    if (!item) return;

    setText("spec-code", item.code || "SPEC-CUSTOM");
    setText("spec-category", item.category || "热爱");
    setText("spec-title", item.title);
    setText("spec-summary", item.summary);

    const energy = Math.max(40, Math.min(100, Number(item.energy || 90)));
    setText("spec-energy-title", item.isSample ? "示例热爱指数" : "自定热爱热度");
    setText("spec-energy-label", energy + "%");
    const fill = document.getElementById("spec-energy-fill");
    if (fill) fill.style.width = energy + "%";

    const iconBox = document.getElementById("spec-icon-box");
    if (iconBox) {
      iconBox.innerHTML = ICON_SVGS[item.icon] || ICON_SVGS.spark;
    }

    const boostCount = Number(state.boosts[item.id] || 0);
    setText("spec-boost-label", "点亮同频 (+" + boostCount + ")");
    setText(
      "spec-note",
      item.tagNote || "已由手账主人亲手收录进 VOL.14 热爱清单"
    );
  }

  function setupAddHobbyForm() {
    const toggleBtn = document.getElementById("toggle-add-hobby-btn");
    const form = document.getElementById("add-hobby-form");
    if (!toggleBtn || !form) return;

    toggleBtn.addEventListener("click", function () {
      const opening = form.hidden;
      form.hidden = !opening;
      toggleBtn.setAttribute("aria-expanded", String(opening));
      if (opening) {
        const input = document.getElementById("new-hobby-title");
        if (input) input.focus();
      }
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const titleInput = document.getElementById("new-hobby-title");
      const catInput = document.getElementById("new-hobby-cat");
      const descInput = document.getElementById("new-hobby-desc");
      const title = titleInput ? titleInput.value.trim() : "";
      const category = catInput ? catInput.value : "正在沉迷";
      const summary = descInput ? descInput.value.trim() : "";
      if (!title || !summary) return;

      const nextIndex = state.customHobbies.length + 1;
      const newItem = {
        id: "custom-" + Date.now(),
        title: title,
        category: category,
        code: "USER-" + String(nextIndex).padStart(2, "0"),
        icon: "spark",
        energy: 98,
        isSample: false,
        summary: summary,
        tagNote: "自定义新增条目 · 已保存在当前手账"
      };
      state.customHobbies.push(newItem);
      safeWriteJSON(STORAGE_KEYS.customHobbies, state.customHobbies);
      state.activeCategory = "全部";
      state.activeInterestId = newItem.id;
      form.reset();
      form.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      playPaperFlipSound();
      renderInterestsList();
    });
  }

  /* ========================================================================
     Spread 4: Wax-Sealed Birthday Envelopes, Fortunes, Wish Vault & PNG Pass
     ======================================================================== */
  function setupEnvelopes() {
    const buttons = document.querySelectorAll("[data-toggle-envelope]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const envId = btn.getAttribute("data-toggle-envelope");
        if (envId === "env-secret" && !state.secretUnlocked) {
          const card = document.getElementById("env-secret");
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          setText("secret-env-status", "请先吹灭首屏全部 14 根蜡烛，或点击下方「提前解封看看」");
          return;
        }
        toggleEnvelope(envId);
      });
    });

    const peekBtn = document.getElementById("peek-secret-btn");
    if (peekBtn) {
      peekBtn.addEventListener("click", function () {
        unlockSecretEnvelope(false);
        openEnvelope("env-secret", false);
      });
    }

    const drawBtn = document.getElementById("draw-fortune-btn");
    if (drawBtn) {
      drawBtn.addEventListener("click", function () {
        drawNextFortune(true);
      });
    }

    const wishForm = document.getElementById("wish-form");
    if (wishForm) {
      wishForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const input = document.getElementById("wish-input");
        const text = input ? input.value.trim() : "";
        if (!text) return;
        const now = new Date();
        const stamp =
          now.getFullYear() +
          "." +
          String(now.getMonth() + 1).padStart(2, "0") +
          "." +
          String(now.getDate()).padStart(2, "0");
        state.wishes.unshift({ text: text, date: stamp });
        if (state.wishes.length > 6) state.wishes = state.wishes.slice(0, 6);
        safeWriteJSON(STORAGE_KEYS.wishes, state.wishes);
        input.value = "";
        playPaperFlipSound();
        renderSavedWishes();
      });
    }

    const downloadBtn = document.getElementById("download-pass-btn");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", downloadBirthdayPassPng);
    }

    // Restore previously opened user envelopes (keep secret locked until unlocked in-session or opened explicitly)
    state.openedEnvelopes.forEach(function (id) {
      if (id === "env-secret") return;
      openEnvelope(id, true);
    });

    drawNextFortune(false);
    renderSavedWishes();
    updateOpenedCount();
  }

  function toggleEnvelope(envId) {
    const card = document.getElementById(envId);
    if (!card) return;
    const isOpened = card.dataset.opened === "true";
    if (isOpened) {
      closeEnvelope(envId);
    } else {
      openEnvelope(envId, false);
    }
  }

  function openEnvelope(envId, silent) {
    const card = document.getElementById(envId);
    if (!card) return;
    card.dataset.opened = "true";
    const sealed = card.querySelector(".envelope-sealed-view");
    const content = card.querySelector(".envelope-content");
    const status = card.querySelector("[data-status]");
    const btn = card.querySelector("[data-toggle-envelope]");

    if (sealed) sealed.hidden = true;
    if (content) content.hidden = false;
    if (status) status.textContent = "已拆封 · 属于十四岁的记录";
    if (btn) {
      btn.textContent = "折起信封";
      btn.setAttribute("aria-expanded", "true");
    }

    if (state.openedEnvelopes.indexOf(envId) === -1 && envId !== "env-secret") {
      state.openedEnvelopes.push(envId);
      safeWriteJSON(STORAGE_KEYS.opened, state.openedEnvelopes);
    }
    if (!silent) playPaperFlipSound();
    updateOpenedCount();
  }

  function closeEnvelope(envId) {
    const card = document.getElementById(envId);
    if (!card) return;
    card.dataset.opened = "false";
    const sealed = card.querySelector(".envelope-sealed-view");
    const content = card.querySelector(".envelope-content");
    const status = card.querySelector("[data-status]");
    const btn = card.querySelector("[data-toggle-envelope]");

    if (sealed) sealed.hidden = false;
    if (content) content.hidden = true;
    if (status) status.textContent = "已收好 · 随时可再次拆开";
    if (btn) {
      btn.textContent = "再次拆封";
      btn.setAttribute("aria-expanded", "false");
    }
    playPaperFlipSound();
    updateOpenedCount();
  }

  function unlockSecretEnvelope(withBurst) {
    state.secretUnlocked = true;
    const card = document.getElementById("env-secret");
    if (!card) return;
    card.dataset.locked = "false";
    setText("secret-env-status", "已解封 · 点击领取 14 岁纪念通行证");
    const btn = document.getElementById("secret-open-btn");
    if (btn && card.dataset.opened !== "true") {
      btn.textContent = "拆开通行证";
    }
    if (withBurst) {
      openEnvelope("env-secret", true);
    }
  }

  function updateOpenedCount() {
    const openedCards = document.querySelectorAll('.envelope-card[data-opened="true"]').length;
    setText("opened-envelope-count", "已拆封 " + openedCards + " / 4 枚信封");
  }

  function drawNextFortune(advance) {
    const list = state.config.fortunes || [];
    if (!list.length) return;
    if (advance) {
      state.fortuneIndex = (state.fortuneIndex + 1 + Math.floor(Math.random() * 2)) % list.length;
      playPaperFlipSound();
    }
    const f = list[state.fortuneIndex];
    setText("fortune-code", f.code);
    setText("fortune-text", f.text);
  }

  function renderSavedWishes() {
    const list = document.getElementById("saved-wishes");
    if (!list) return;
    list.innerHTML = "";
    if (!state.wishes.length) {
      const li = document.createElement("li");
      li.className = "saved-wish-item";
      li.textContent = "还没有写下愿望——把十四岁最想实现的一件事封存进来吧。";
      list.appendChild(li);
      return;
    }
    state.wishes.forEach(function (w) {
      const li = document.createElement("li");
      li.className = "saved-wish-item";
      const text = document.createElement("span");
      text.textContent = w.text;
      const meta = document.createElement("span");
      meta.className = "saved-wish-meta tabular";
      meta.textContent = "已封存 · " + w.date;
      li.appendChild(text);
      li.appendChild(meta);
      list.appendChild(li);
    });
  }

  /* Generate crisp downloadable 14th-Birthday Keepsake Pass PNG via Canvas */
  function downloadBirthdayPassPng() {
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 680;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const name = String(state.config.recipientName || "lzc").toUpperCase();
    const motto = String(state.config.motto || "把热爱留给明天，把快乐留给十四岁的每一天。");
    const sender = String(state.config.senderName || "送你这份礼物的朋友");

    // Outer Cobalt Frame
    ctx.fillStyle = "#1545B8";
    ctx.fillRect(0, 0, 1200, 680);

    // Cotton Paper Card
    ctx.fillStyle = "#F6F2E8";
    ctx.fillRect(36, 36, 1128, 608);
    ctx.strokeStyle = "#141A29";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1128, 608);

    // Subtle Drafting Grid
    ctx.strokeStyle = "rgba(21, 69, 184, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 72; x < 1164; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 36);
      ctx.lineTo(x, 644);
      ctx.stroke();
    }
    for (let y = 72; y < 644; y += 36) {
      ctx.beginPath();
      ctx.moveTo(36, y);
      ctx.lineTo(1164, y);
      ctx.stroke();
    }

    // Top Cobalt Masthead
    ctx.fillStyle = "#1545B8";
    ctx.fillRect(36, 36, 1128, 92);
    ctx.fillStyle = "#F6F2E8";
    ctx.font = '900 32px "Archivo Black", "Noto Sans SC", sans-serif';
    ctx.fillText(name + " · VOL.14 BIRTHDAY PASS", 76, 94);
    ctx.fillStyle = "#FDE68A";
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText("EDITION NO. 014", 930, 90);

    // Monumental 14 Badge Box
    ctx.fillStyle = "#1545B8";
    ctx.fillRect(790, 176, 326, 360);
    ctx.strokeStyle = "#141A29";
    ctx.lineWidth = 4;
    ctx.strokeRect(790, 176, 326, 360);
    ctx.fillStyle = "#FEF08A";
    ctx.font = '900 180px "Archivo Black", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("14", 953, 396);
    ctx.fillStyle = "#F6F2E8";
    ctx.font = '700 22px "Noto Sans SC", sans-serif';
    ctx.fillText("十四岁正式启程", 953, 488);
    ctx.textAlign = "left";

    // Main Typography
    ctx.fillStyle = "#141A29";
    ctx.font = '900 66px "Noto Sans SC", sans-serif';
    ctx.fillText("祝 " + state.config.recipientName + " 十四岁快乐", 76, 266, 680);

    ctx.fillStyle = "#344260";
    ctx.font = '700 26px "Noto Sans SC", sans-serif';
    ctx.fillText(motto.slice(0, 28), 76, 342, 680);
    if (motto.length > 28) {
      ctx.fillText(motto.slice(28, 56), 76, 384, 680);
    }

    // Mood Stamp Pill
    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(76, 444, 280, 54);
    ctx.strokeStyle = "#141A29";
    ctx.lineWidth = 3;
    ctx.strokeRect(76, 444, 280, 54);
    ctx.fillStyle = "#141A29";
    ctx.font = '900 22px "Noto Sans SC", sans-serif';
    ctx.fillText("印章：" + state.selectedMood, 98, 480);

    // Bottom Rule
    ctx.strokeStyle = "#1545B8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(76, 568);
    ctx.lineTo(1116, 568);
    ctx.stroke();

    ctx.fillStyle = "#1545B8";
    ctx.font = '700 20px "Noto Sans SC", sans-serif';
    ctx.fillText("赠予：" + state.config.recipientName + "   ·   署名：" + sender, 76, 610);

    const link = document.createElement("a");
    link.download = (state.config.recipientName || "lzc") + "-14th-birthday-pass.png";
    link.href = c.toDataURL("image/png");
    link.click();
    playPaperFlipSound();
  }

  /* ========================================================================
     Gift-Giver Live Customizer Drawer
     ======================================================================== */
  const customizerDrawer = document.getElementById("customizer-drawer");
  const customizerToggle = document.getElementById("customizer-toggle");

  function setCustomizerOpen(open) {
    if (!customizerDrawer || !customizerToggle) return;
    customizerDrawer.hidden = !open;
    customizerToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      populateCustomizerForm();
      customizerDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function populateCustomizerForm() {
    const c = state.config;
    setVal("cfg-name", c.recipientName || "lzc");
    setVal("cfg-date", c.birthdayDateLabel || "");
    setVal("cfg-sender", c.senderName || "");
    setVal("cfg-motto", c.motto || "");
    const letterText = Array.isArray(c.openingLetter)
      ? c.openingLetter.join("\n\n")
      : String(c.openingLetter || "");
    setVal("cfg-letter", letterText);
  }

  function setVal(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value;
  }

  function setupCustomizer() {
    if (customizerToggle) {
      customizerToggle.addEventListener("click", function () {
        setCustomizerOpen(customizerDrawer ? customizerDrawer.hidden : true);
      });
    }

    const closeBtn = document.getElementById("close-customizer-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setCustomizerOpen(false);
      });
    }

    const footerCustomBtn = document.getElementById("footer-customizer-btn");
    if (footerCustomBtn) {
      footerCustomBtn.addEventListener("click", function () {
        setCustomizerOpen(true);
      });
    }

    const form = document.getElementById("customizer-form");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const name = (document.getElementById("cfg-name").value || "").trim() || "lzc";
        const dateLabel = (document.getElementById("cfg-date").value || "").trim();
        const sender = (document.getElementById("cfg-sender").value || "").trim();
        const motto = (document.getElementById("cfg-motto").value || "").trim();
        const letterRaw = (document.getElementById("cfg-letter").value || "").trim();
        const letterArr = letterRaw
          ? letterRaw.split(/\n\s*\n/).map(function (s) {
              return s.trim();
            }).filter(Boolean)
          : baseConfig.openingLetter;

        const overrides = {
          recipientName: name,
          birthdayDateLabel: dateLabel || baseConfig.birthdayDateLabel,
          senderName: sender || baseConfig.senderName,
          motto: motto || baseConfig.motto,
          openingLetter: letterArr
        };
        safeWriteJSON(STORAGE_KEYS.overrides, overrides);
        state.config = mergeConfig(baseConfig, overrides);
        renderConfigBindings();
        setText("customizer-status", "已保存并实时更新整页内容！");
        playPaperFlipSound();
      });
    }

    const copyBtn = document.getElementById("copy-config-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const exportObj = Object.assign({}, state.config, {
          interests: getAllInterests()
        });
        const code =
          "window.LZC_BIRTHDAY_CONFIG = " + JSON.stringify(exportObj, null, 2) + ";\n";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(code)
            .then(function () {
              setText("customizer-status", "配置代码已复制！粘贴替换 lzc-config.js 即可永久生效。");
            })
            .catch(function () {
              setText("customizer-status", "复制受限，可直接编辑目录里的 lzc-config.js 文件。");
            });
        } else {
          setText("customizer-status", "当前环境不支持一键剪贴板，可直接编辑 lzc-config.js。");
        }
      });
    }

    const resetBtn = document.getElementById("reset-config-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        try {
          localStorage.removeItem(STORAGE_KEYS.overrides);
        } catch {
          // ignore
        }
        state.config = mergeConfig(baseConfig, {});
        renderConfigBindings();
        setText("customizer-status", "已恢复默认文案。");
      });
    }
  }

  /* ========================================================================
     Navigation, Spine Spy & Utility Controls
     ======================================================================== */
  function setupNavigationAndControls() {
    // Primary blow/relight CTA
    const primaryBlow = document.getElementById("primary-blow-btn");
    if (primaryBlow) {
      primaryBlow.addEventListener("click", blowAllCandlesStaggered);
    }

    const footerRelight = document.getElementById("footer-relight-btn");
    if (footerRelight) {
      footerRelight.addEventListener("click", function () {
        relightAllCandles();
        const ritual = document.getElementById("ritual");
        if (ritual) ritual.scrollIntoView({ behavior: "smooth" });
      });
    }

    if (micBtn) {
      micBtn.addEventListener("click", toggleMicBlow);
    }

    // Sound toggle
    const soundBtn = document.getElementById("sound-toggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        state.soundEnabled = !state.soundEnabled;
        soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
        setText("sound-label", state.soundEnabled ? "音效开" : "已静音");
        const wave = document.getElementById("sound-wave-path");
        if (wave) wave.style.opacity = state.soundEnabled ? "1" : "0.25";
        if (state.soundEnabled) playPaperFlipSound();
      });
    }

    // Mobile menu drawer
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navCluster = document.getElementById("nav-cluster");
    if (menuBtn && navCluster) {
      menuBtn.addEventListener("click", function () {
        const next = !navCluster.classList.contains("is-open");
        navCluster.classList.toggle("is-open", next);
        menuBtn.setAttribute("aria-expanded", String(next));
      });
      navCluster.querySelectorAll("a.nav-tab").forEach(function (link) {
        link.addEventListener("click", function () {
          navCluster.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Boost button on active hobby specimen
    const boostBtn = document.getElementById("spec-boost-btn");
    if (boostBtn) {
      boostBtn.addEventListener("click", function () {
        if (!state.activeInterestId) return;
        const curr = Number(state.boosts[state.activeInterestId] || 0) + 1;
        state.boosts[state.activeInterestId] = curr;
        safeWriteJSON(STORAGE_KEYS.boosts, state.boosts);
        setText("spec-boost-label", "点亮同频 (+" + curr + ")");
        playCandleNote(curr % 14, false);
      });
    }

    // Spine dot clicks
    document.querySelectorAll(".spine-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        const targetId = dot.getAttribute("data-target");
        const el = targetId && document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Active section observer syncing masthead tabs & spine dots
    const sections = ["ritual", "profile", "interests", "wishes"]
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const activeId = entry.target.id;
            document.querySelectorAll(".nav-tab").forEach(function (tab) {
              tab.classList.toggle("is-active", tab.getAttribute("data-nav") === activeId);
            });
            document.querySelectorAll(".spine-dot").forEach(function (dot) {
              dot.setAttribute("aria-current", String(dot.getAttribute("data-target") === activeId));
            });
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
      );
      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }

    // Escape closes customizer drawer
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && customizerDrawer && !customizerDrawer.hidden) {
        setCustomizerOpen(false);
      }
    });
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  renderConfigBindings();
  buildCandles();
  buildMilestonesAndMoods();
  buildInterestsArchive();
  setupAddHobbyForm();
  setupEnvelopes();
  setupCustomizer();
  setupNavigationAndControls();
})();
