"use strict";

(function initQuizGame() {
  const STORAGE_KEY = "tthcm_quiz_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // ================= PERSISTENCE =================
  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { highScore: 0, bestSurvival: 0, mistakes: [], sound: true, dark: false };
      }
      const parsed = JSON.parse(raw);
      return {
        highScore: Number.isFinite(parsed.highScore) ? parsed.highScore : 0,
        bestSurvival: Number.isFinite(parsed.bestSurvival) ? parsed.bestSurvival : 0,
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        sound: typeof parsed.sound === "boolean" ? parsed.sound : true,
        dark: typeof parsed.dark === "boolean" ? parsed.dark : false
      };
    } catch {
      return { highScore: 0, bestSurvival: 0, mistakes: [], sound: true, dark: false };
    }
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }

  const saved = loadSavedState();

  // ================= WEB AUDIO SFX =================
  let audioCtx = null;
  function getAudioContext() {
    if (!saved.sound) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", startOffset = 0, gainPeak = 0.14) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    correct() {
      playTone(587.33, 0.12, "triangle", 0, 0.14);
      playTone(880, 0.22, "triangle", 0.09, 0.14);
    },
    wrong() {
      playTone(220, 0.16, "sawtooth", 0, 0.1);
      playTone(165, 0.24, "sawtooth", 0.12, 0.1);
    },
    lifeline() {
      playTone(523.25, 0.1, "sine", 0, 0.12);
      playTone(659.25, 0.14, "sine", 0.08, 0.12);
    },
    victory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(f, 0.22, "triangle", idx * 0.1, 0.14);
      });
    }
  };

  // ================= CONFETTI CANVAS =================
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  let confettiParticles = [];
  let confettiAnimId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti() {
    const colors = ["#b91c1c", "#f59e0b", "#16a34a", "#2563eb", "#fde047"];
    confettiParticles = Array.from({ length: 110 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    function tick() {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let active = 0;
      for (const p of confettiParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > confettiCanvas.height * 0.78) {
          p.life -= 0.03;
        }
        if (p.life > 0 && p.y < confettiCanvas.height + 40) {
          active++;
          confettiCtx.save();
          confettiCtx.globalAlpha = Math.max(0, p.life);
          confettiCtx.translate(p.x, p.y);
          confettiCtx.rotate(p.angle);
          confettiCtx.fillStyle = p.color;
          confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          confettiCtx.restore();
        }
      }
      if (active > 0) {
        confettiAnimId = requestAnimationFrame(tick);
      } else {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiAnimId = null;
      }
    }
    tick();
  }

  // ================= DOM REFERENCES =================
  const el = {
    screenHome: document.getElementById("screen-home"),
    screenGame: document.getElementById("screen-game"),
    screenResult: document.getElementById("screen-result"),
    btnSound: document.getElementById("btn-sound"),
    btnTheme: document.getElementById("btn-theme"),
    statHighscore: document.getElementById("stat-highscore"),
    statSurvival: document.getElementById("stat-survival"),
    statMistakes: document.getElementById("stat-mistakes"),
    modeCards: Array.from(document.querySelectorAll(".mode-card")),
    chapterGrid: document.getElementById("chapter-grid"),
    btnToggleAllChapters: document.getElementById("btn-toggle-all-chapters"),
    selectDifficulty: document.getElementById("select-difficulty"),
    selectCount: document.getElementById("select-count"),
    chkShuffleQ: document.getElementById("chk-shuffle-q"),
    chkShuffleOpt: document.getElementById("chk-shuffle-opt"),
    poolCount: document.getElementById("pool-count"),
    btnStart: document.getElementById("btn-start"),
    btnPracticeMistakes: document.getElementById("btn-practice-mistakes"),
    mistakeBtnCount: document.getElementById("mistake-btn-count"),
    btnClearMistakes: document.getElementById("btn-clear-mistakes"),

    btnQuit: document.getElementById("btn-quit"),
    hudProgress: document.getElementById("hud-progress"),
    hudHearts: document.getElementById("hud-hearts"),
    hudCombo: document.getElementById("hud-combo"),
    hudScoreVal: document.getElementById("hud-score-val"),
    hudTimer: document.getElementById("hud-timer"),
    hudTimerVal: document.getElementById("hud-timer-val"),
    progressFill: document.getElementById("progress-fill"),
    lifelinesBar: document.getElementById("lifelines-bar"),
    ll5050: document.getElementById("ll-5050"),
    llFreeze: document.getElementById("ll-freeze"),
    llSkip: document.getElementById("ll-skip"),

    qOrigNum: document.getElementById("q-orig-num"),
    qChapter: document.getElementById("q-chapter"),
    qDifficulty: document.getElementById("q-difficulty"),
    qText: document.getElementById("q-text"),
    optionsList: document.getElementById("options-list"),
    feedbackBanner: document.getElementById("feedback-banner"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackDetail: document.getElementById("feedback-detail"),
    btnNext: document.getElementById("btn-next"),

    resultEmblem: document.getElementById("result-emblem"),
    resultRank: document.getElementById("result-rank"),
    resultSubtitle: document.getElementById("result-subtitle"),
    resScore: document.getElementById("res-score"),
    resAccuracy: document.getElementById("res-accuracy"),
    resRatio: document.getElementById("res-ratio"),
    resCombo: document.getElementById("res-combo"),
    btnReplay: document.getElementById("btn-replay"),
    btnRetryWrong: document.getElementById("btn-retry-wrong"),
    btnHome: document.getElementById("btn-home"),
    reviewTabs: Array.from(document.querySelectorAll(".filter-tab")),
    reviewList: document.getElementById("review-list")
  };

  // ================= GAME STATE =================
  const config = {
    mode: "arcade", // arcade | practice | survival
    selectedChapters: new Set(CHAPTERS.map((c) => c.id)),
    difficulty: "ALL",
    count: "20",
    shuffleQuestions: true,
    shuffleOptions: true
  };

  let session = null;
  let timerId = null;
  let reviewFilter = "all";

  // ================= UTILITIES =================
  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showScreen(name) {
    el.screenHome.classList.toggle("active", name === "home");
    el.screenGame.classList.toggle("active", name === "game");
    el.screenResult.classList.toggle("active", name === "result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function getFilteredPool() {
    return QUESTIONS.filter((q) => {
      if (!config.selectedChapters.has(q.chapter)) return false;
      if (config.difficulty !== "ALL" && q.difficulty !== config.difficulty) return false;
      return true;
    });
  }

  function getTimeForQuestion(difficulty) {
    if (difficulty === "DỄ") return 18;
    if (difficulty === "KHÓ") return 28;
    return 22;
  }

  // ================= HOME RENDERING =================
  function syncThemeAndSound() {
    document.body.classList.toggle("dark", saved.dark);
    el.btnTheme.textContent = saved.dark ? "☀️" : "🌙";
    el.btnSound.textContent = saved.sound ? "🔊" : "🔇";
  }

  function updateHomeStats() {
    el.statHighscore.textContent = String(saved.highScore);
    el.statSurvival.textContent = String(saved.bestSurvival);
    el.statMistakes.textContent = String(saved.mistakes.length);
    el.mistakeBtnCount.textContent = String(saved.mistakes.length);
    el.btnPracticeMistakes.disabled = saved.mistakes.length === 0;
    el.btnClearMistakes.hidden = saved.mistakes.length === 0;
  }

  function renderChapterChips() {
    clearChildren(el.chapterGrid);
    for (const ch of CHAPTERS) {
      const count = QUESTIONS.filter((q) => q.chapter === ch.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-chip" + (config.selectedChapters.has(ch.id) ? " selected" : "");
      btn.dataset.chapterId = String(ch.id);

      const head = document.createElement("div");
      head.className = "chapter-chip-head";

      const titleSpan = document.createElement("span");
      titleSpan.textContent = ch.title;

      const countSpan = document.createElement("span");
      countSpan.className = "chapter-chip-count";
      countSpan.textContent = `${count} câu`;

      head.appendChild(titleSpan);
      head.appendChild(countSpan);

      const desc = document.createElement("div");
      desc.className = "chapter-chip-desc";
      desc.textContent = ch.subtitle;

      btn.appendChild(head);
      btn.appendChild(desc);

      btn.addEventListener("click", () => {
        if (config.selectedChapters.has(ch.id)) {
          config.selectedChapters.delete(ch.id);
        } else {
          config.selectedChapters.add(ch.id);
        }
        renderChapterChips();
        updatePoolSummary();
      });

      el.chapterGrid.appendChild(btn);
    }
  }

  function updatePoolSummary() {
    const pool = getFilteredPool();
    el.poolCount.textContent = String(pool.length);
    el.btnStart.disabled = pool.length === 0;
  }

  // ================= SESSION ENGINE =================
  function prepareQuestionItem(rawQuestion) {
    const indexed = rawQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQuestion.answer
    }));
    const ordered = config.shuffleOptions ? shuffleArray(indexed) : indexed;
    return {
      raw: rawQuestion,
      options: ordered,
      correctIndex: ordered.findIndex((o) => o.isCorrect)
    };
  }

  function startSession(customPool = null, forcedMode = null) {
    const mode = forcedMode || config.mode;
    const basePool = customPool ? customPool.slice() : getFilteredPool();
    if (basePool.length === 0) return;

    const orderedPool = config.shuffleQuestions ? shuffleArray(basePool) : basePool;
    let chosen = orderedPool;

    if (!customPool && mode !== "survival" && config.count !== "ALL") {
      const limit = parseInt(config.count, 10);
      if (Number.isFinite(limit) && limit > 0) {
        chosen = orderedPool.slice(0, limit);
      }
    }

    const extraReserve = orderedPool.slice(chosen.length);

    session = {
      mode,
      isMistakeDrill: Boolean(customPool),
      queue: chosen.map(prepareQuestionItem),
      reserve: extraReserve.map(prepareQuestionItem),
      index: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      maxStreak: 0,
      hearts: mode === "arcade" ? 3 : mode === "survival" ? 1 : Infinity,
      maxHearts: mode === "arcade" ? 3 : mode === "survival" ? 1 : 0,
      answered: false,
      frozen: false,
      timeLeft: 0,
      lifelines: {
        fifty: mode === "arcade",
        freeze: mode === "arcade",
        skip: mode === "arcade"
      },
      history: []
    };

    showScreen("game");
    renderCurrentQuestion();
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function updateHud() {
    const total = session.queue.length;
    el.hudProgress.textContent =
      session.mode === "survival"
        ? `Câu #${session.index + 1}`
        : `Câu ${Math.min(session.index + 1, total)} / ${total}`;

    el.hudScoreVal.textContent = String(session.score);

    if (session.mode === "practice") {
      el.hudHearts.textContent = "∞ Ôn tập";
    } else {
      const full = "❤️".repeat(Math.max(0, session.hearts));
      const empty = "🖤".repeat(Math.max(0, session.maxHearts - session.hearts));
      el.hudHearts.textContent = full + empty;
    }

    if (session.streak >= 2) {
      const mult = getComboMultiplier(session.streak);
      el.hudCombo.hidden = false;
      el.hudCombo.textContent = `🔥 Chuỗi ${session.streak} (x${mult})`;
    } else {
      el.hudCombo.hidden = true;
    }

    const pct = session.mode === "survival"
      ? Math.min(100, ((session.index + (session.answered ? 1 : 0)) / Math.max(1, total)) * 100)
      : ((session.index + (session.answered ? 1 : 0)) / Math.max(1, total)) * 100;
    el.progressFill.style.width = `${pct}%`;

    // Lifelines
    el.lifelinesBar.hidden = session.mode !== "arcade";
    el.ll5050.disabled = !session.lifelines.fifty || session.answered;
    el.llFreeze.disabled = !session.lifelines.freeze || session.answered || session.frozen;
    el.llSkip.disabled = !session.lifelines.skip || session.answered;
  }

  function getComboMultiplier(streak) {
    if (streak >= 8) return 3;
    if (streak >= 5) return 2;
    if (streak >= 3) return 1.5;
    return 1;
  }

  function startTimer(seconds) {
    stopTimer();
    session.timeLeft = seconds;
    session.frozen = false;

    if (session.mode === "practice") {
      el.hudTimer.hidden = true;
      return;
    }

    el.hudTimer.hidden = false;
    el.hudTimer.classList.remove("urgent", "frozen");
    el.hudTimerVal.textContent = String(session.timeLeft);

    timerId = setInterval(() => {
      if (!session || session.answered || session.frozen) return;
      session.timeLeft--;
      el.hudTimerVal.textContent = String(Math.max(0, session.timeLeft));
      if (session.timeLeft <= 5) {
        el.hudTimer.classList.add("urgent");
      }
      if (session.timeLeft <= 0) {
        stopTimer();
        handleAnswer(-1, true);
      }
    }, 1000);
  }

  function renderCurrentQuestion() {
    const item = session.queue[session.index];
    if (!item) {
      finishSession();
      return;
    }

    session.answered = false;
    el.feedbackBanner.hidden = true;
    el.feedbackBanner.className = "feedback-banner";
    el.btnNext.hidden = true;

    const q = item.raw;
    el.qOrigNum.textContent = q.origNum;
    el.qChapter.textContent = `Chương ${q.chapter}`;
    el.qDifficulty.textContent = q.difficulty === "TB" ? "Trung bình" : q.difficulty;
    el.qDifficulty.className = "meta-tag tag-diff" +
      (q.difficulty === "KHÓ" ? " diff-hard" : q.difficulty === "DỄ" ? " diff-easy" : "");

    el.qText.textContent = q.question;

    clearChildren(el.optionsList);
    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.optIndex = String(idx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      btn.appendChild(letter);
      btn.appendChild(textSpan);
      btn.addEventListener("click", () => handleAnswer(idx, false));
      el.optionsList.appendChild(btn);
    });

    updateHud();
    startTimer(getTimeForQuestion(q.difficulty));
  }

  function recordMistake(questionId, wasCorrect) {
    const idx = saved.mistakes.indexOf(questionId);
    if (!wasCorrect && idx === -1) {
      saved.mistakes.push(questionId);
      persistState();
    } else if (wasCorrect && session.isMistakeDrill && idx !== -1) {
      saved.mistakes.splice(idx, 1);
      persistState();
    }
  }

  function handleAnswer(selectedIndex, timedOut) {
    if (!session || session.answered) return;
    session.answered = true;
    stopTimer();

    const item = session.queue[session.index];
    const isCorrect = !timedOut && selectedIndex === item.correctIndex;

    const optionButtons = Array.from(el.optionsList.querySelectorAll(".option-btn"));
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("wrong");
      }
    });

    let earned = 0;
    if (isCorrect) {
      session.correctCount++;
      session.streak++;
      if (session.streak > session.maxStreak) session.maxStreak = session.streak;

      const base = item.raw.difficulty === "KHÓ" ? 150 : item.raw.difficulty === "TB" ? 120 : 100;
      const speedBonus = session.mode === "practice" ? 0 : Math.max(0, session.timeLeft * 3);
      earned = Math.round((base + speedBonus) * getComboMultiplier(session.streak));
      session.score += earned;
      sfx.correct();
    } else {
      session.streak = 0;
      if (session.mode !== "practice") {
        session.hearts = Math.max(0, session.hearts - 1);
      }
      sfx.wrong();
    }

    recordMistake(item.raw.id, isCorrect);

    session.history.push({
      item,
      selectedIndex,
      timedOut,
      isCorrect
    });

    // Show feedback banner safely
    el.feedbackBanner.hidden = false;
    el.feedbackBanner.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      el.feedbackTitle.textContent = `Chính xác! +${earned} điểm`;
      el.feedbackDetail.textContent = `Đáp án đúng: ${LETTERS[item.correctIndex]}. ${item.options[item.correctIndex].text}`;
    } else {
      el.feedbackTitle.textContent = timedOut ? "Hết giờ!" : "Chưa chính xác!";
      el.feedbackDetail.textContent = `Đáp án đúng là ${LETTERS[item.correctIndex]}: ${item.options[item.correctIndex].text}`;
    }

    const outOfHearts = session.mode !== "practice" && session.hearts <= 0;
    const isLastQuestion = session.index >= session.queue.length - 1;

    el.btnNext.hidden = false;
    el.btnNext.textContent = outOfHearts || isLastQuestion ? "Xem kết quả →" : "Câu tiếp theo →";
    updateHud();
  }

  function advanceQuestion() {
    if (!session || !session.answered) return;
    const outOfHearts = session.mode !== "practice" && session.hearts <= 0;
    if (outOfHearts || session.index >= session.queue.length - 1) {
      finishSession();
      return;
    }
    session.index++;
    renderCurrentQuestion();
  }

  // ================= LIFELINES =================
  el.ll5050.addEventListener("click", () => {
    if (!session || !session.lifelines.fifty || session.answered) return;
    session.lifelines.fifty = false;
    sfx.lifeline();

    const item = session.queue[session.index];
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== item.correctIndex);
    const toEliminate = shuffleArray(wrongIndices).slice(0, 2);

    const buttons = el.optionsList.querySelectorAll(".option-btn");
    toEliminate.forEach((idx) => {
      if (buttons[idx]) {
        buttons[idx].classList.add("eliminated");
        buttons[idx].disabled = true;
      }
    });
    updateHud();
  });

  el.llFreeze.addEventListener("click", () => {
    if (!session || !session.lifelines.freeze || session.answered) return;
    session.lifelines.freeze = false;
    session.frozen = true;
    sfx.lifeline();
    el.hudTimer.classList.remove("urgent");
    el.hudTimer.classList.add("frozen");
    updateHud();
  });

  el.llSkip.addEventListener("click", () => {
    if (!session || !session.lifelines.skip || session.answered) return;
    session.lifelines.skip = false;
    stopTimer();
    sfx.lifeline();

    if (session.reserve.length > 0) {
      session.queue[session.index] = session.reserve.shift();
      renderCurrentQuestion();
    } else if (session.index < session.queue.length - 1) {
      session.queue.splice(session.index, 1);
      renderCurrentQuestion();
    } else {
      finishSession();
    }
  });

  // ================= FINISH & REVIEW =================
  function finishSession() {
    stopTimer();
    const totalAnswered = session.history.length;
    const accuracy = totalAnswered > 0 ? Math.round((session.correctCount / totalAnswered) * 100) : 0;

    let newRecord = false;
    if (session.score > saved.highScore) {
      saved.highScore = session.score;
      newRecord = true;
    }
    if (session.mode === "survival" && session.correctCount > saved.bestSurvival) {
      saved.bestSurvival = session.correctCount;
      newRecord = true;
    }
    persistState();
    updateHomeStats();

    let emblem = "📘";
    let rank = "Cần Ôn Thêm!";
    if (accuracy >= 90) {
      emblem = "🏆";
      rank = "Xuất Sắc — Bậc Thầy Tư Tưởng!";
    } else if (accuracy >= 75) {
      emblem = "🥇";
      rank = "Giỏi — Nắm Rất Chắc Kiến Thức!";
    } else if (accuracy >= 55) {
      emblem = "🎖️";
      rank = "Khá — Tiếp Tục Phát Huy!";
    }

    el.resultEmblem.textContent = emblem;
    el.resultRank.textContent = rank;
    el.resultSubtitle.textContent = newRecord
      ? "Chúc mừng! Bạn vừa thiết lập kỷ lục cá nhân mới!"
      : session.hearts <= 0 && session.mode !== "practice"
        ? "Bạn đã hết mạng — hãy xem lại các câu sai bên dưới để rút kinh nghiệm."
        : "Bạn đã hoàn thành vòng thi. Kiểm tra lại chi tiết từng câu bên dưới.";

    el.resScore.textContent = String(session.score);
    el.resAccuracy.textContent = `${accuracy}%`;
    el.resRatio.textContent = `${session.correctCount} / ${totalAnswered}`;
    el.resCombo.textContent = String(session.maxStreak);

    const wrongItems = session.history.filter((h) => !h.isCorrect);
    el.btnRetryWrong.hidden = wrongItems.length === 0;
    if (wrongItems.length > 0) {
      el.btnRetryWrong.textContent = `Ôn ngay ${wrongItems.length} câu vừa sai`;
    }

    reviewFilter = "all";
    el.reviewTabs.forEach((t) => t.classList.toggle("active", t.dataset.review === "all"));
    renderReviewList();

    showScreen("result");
    if (accuracy >= 80 || newRecord) {
      sfx.victory();
      launchConfetti();
    }
  }

  function renderReviewList() {
    clearChildren(el.reviewList);
    const list = reviewFilter === "wrong"
      ? session.history.filter((h) => !h.isCorrect)
      : session.history;

    if (list.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Tuyệt vời! Không có câu nào sai trong lượt chơi này.";
      el.reviewList.appendChild(empty);
      return;
    }

    list.forEach((entry, idx) => {
      const card = document.createElement("div");
      card.className = "review-item " + (entry.isCorrect ? "correct" : "wrong");

      const qDiv = document.createElement("div");
      qDiv.className = "review-q";
      qDiv.textContent = `${idx + 1}. [${entry.item.raw.origNum} • Chương ${entry.item.raw.chapter} • ${entry.item.raw.difficulty}] ${entry.item.raw.question}`;
      card.appendChild(qDiv);

      const correctOpt = entry.item.options[entry.item.correctIndex];
      const goodDiv = document.createElement("div");
      goodDiv.className = "review-ans good";
      goodDiv.textContent = `✓ Đáp án đúng: ${correctOpt.text}`;
      card.appendChild(goodDiv);

      if (!entry.isCorrect) {
        const badDiv = document.createElement("div");
        badDiv.className = "review-ans bad";
        if (entry.timedOut || entry.selectedIndex < 0) {
          badDiv.textContent = "✗ Bạn đã hết giờ trả lời.";
        } else {
          badDiv.textContent = `✗ Bạn chọn: ${entry.item.options[entry.selectedIndex].text}`;
        }
        card.appendChild(badDiv);
      }

      el.reviewList.appendChild(card);
    });
  }

  // ================= EVENT LISTENERS =================
  el.btnSound.addEventListener("click", () => {
    saved.sound = !saved.sound;
    persistState();
    syncThemeAndSound();
  });

  el.btnTheme.addEventListener("click", () => {
    saved.dark = !saved.dark;
    persistState();
    syncThemeAndSound();
  });

  el.modeCards.forEach((card) => {
    card.addEventListener("click", () => {
      config.mode = card.dataset.mode;
      el.modeCards.forEach((c) => c.classList.toggle("selected", c === card));
      el.selectCount.disabled = config.mode === "survival";
    });
  });

  el.btnToggleAllChapters.addEventListener("click", () => {
    if (config.selectedChapters.size === CHAPTERS.length) {
      config.selectedChapters.clear();
    } else {
      CHAPTERS.forEach((c) => config.selectedChapters.add(c.id));
    }
    renderChapterChips();
    updatePoolSummary();
  });

  el.selectDifficulty.addEventListener("change", (e) => {
    config.difficulty = e.target.value;
    updatePoolSummary();
  });

  el.selectCount.addEventListener("change", (e) => {
    config.count = e.target.value;
  });

  el.chkShuffleQ.addEventListener("change", (e) => {
    config.shuffleQuestions = e.target.checked;
  });

  el.chkShuffleOpt.addEventListener("change", (e) => {
    config.shuffleOptions = e.target.checked;
  });

  el.btnStart.addEventListener("click", () => startSession());

  el.btnPracticeMistakes.addEventListener("click", () => {
    const mistakeSet = new Set(saved.mistakes);
    const pool = QUESTIONS.filter((q) => mistakeSet.has(q.id));
    if (pool.length > 0) {
      startSession(pool, "practice");
    }
  });

  el.btnClearMistakes.addEventListener("click", () => {
    saved.mistakes = [];
    persistState();
    updateHomeStats();
  });

  el.btnQuit.addEventListener("click", () => {
    stopTimer();
    session = null;
    updateHomeStats();
    showScreen("home");
  });

  el.btnNext.addEventListener("click", advanceQuestion);

  el.btnReplay.addEventListener("click", () => {
    if (session && session.isMistakeDrill) {
      const mistakeSet = new Set(saved.mistakes);
      const pool = QUESTIONS.filter((q) => mistakeSet.has(q.id));
      if (pool.length > 0) {
        startSession(pool, "practice");
        return;
      }
    }
    startSession();
  });

  el.btnRetryWrong.addEventListener("click", () => {
    if (!session) return;
    const wrongPool = session.history.filter((h) => !h.isCorrect).map((h) => h.item.raw);
    if (wrongPool.length > 0) {
      startSession(wrongPool, "practice");
    }
  });

  el.btnHome.addEventListener("click", () => {
    stopTimer();
    session = null;
    updateHomeStats();
    showScreen("home");
  });

  el.reviewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      reviewFilter = tab.dataset.review;
      el.reviewTabs.forEach((t) => t.classList.toggle("active", t === tab));
      renderReviewList();
    });
  });

  // Keyboard shortcuts during gameplay
  document.addEventListener("keydown", (e) => {
    if (!el.screenGame.classList.contains("active") || !session) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;

    const key = e.key.toLowerCase();
    if (!session.answered) {
      const keyMap = { a: 0, "1": 0, b: 1, "2": 1, c: 2, "3": 2, d: 3, "4": 3 };
      if (key in keyMap) {
        const idx = keyMap[key];
        const btn = el.optionsList.querySelector(`.option-btn[data-opt-index="${idx}"]`);
        if (btn && !btn.disabled) {
          e.preventDefault();
          handleAnswer(idx, false);
        }
      }
    } else if (key === "enter" || key === " ") {
      e.preventDefault();
      advanceQuestion();
    }
  });

  // ================= BOOT =================
  syncThemeAndSound();
  updateHomeStats();
  renderChapterChips();
  updatePoolSummary();
})();
