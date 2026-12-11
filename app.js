(() => {
  'use strict';

  const DATA = window.TABI_DATA;
  const STORAGE_KEY = 'tabi21_state_v1';

  const DEFAULT_STATE = {
    activeTab: 'plan',
    showYue: true,
    hideRomaji: false,
    slowAudio: false,
    tripDate: '',
    voiceURI: '',
    weekFilter: 'all',
    openDay: 1,
    completedTasks: {},
    completedDays: {},
    kanaMode: 'learn',
    kanaScript: 'hiragana',
    learnRow: 'a',
    masteredKana: {},
    kanaMissed: {},
    quizType: 'mc',
    quizRows: ['a', 'ka'],
    weakestFirst: false,
    wordDrillIndex: 0,
    activePattern: 'wo_kudasai',
    activePatternChip: 0,
    phraseCategory: 'all',
    phraseSearch: '',
    savedPhrases: {},
    kanjiMode: 'cards',
    kanjiCategory: 'all',
    masteredKanji: {},
    activeScenario: 'ramen',
    completedScenarios: {}
  };

  let state = loadState();
  let toastTimer = null;
  let voices = [];
  let currentKanaModalItem = null;
  let currentShowLocalItem = null;
  const activeTraceChars = new Set();

  // Ephemeral quiz & roleplay session state
  let kanaQuizState = {
    score: 0,
    total: 0,
    streak: 0,
    currentItem: null,
    answered: false
  };

  let wordDrillRevealed = false;

  let kanjiQuizState = {
    score: 0,
    total: 0,
    streak: 0,
    currentItem: null,
    answered: false
  };

  let roleplaySession = {
    scenarioId: state.activeScenario,
    turnIndex: 0,
    history: [],
    turnAnswered: false,
    feedback: null,
    completed: false,
    micResult: ''
  };

  // ---------- Helpers ----------
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneFallback(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredCloneFallback(DEFAULT_STATE), parsed);
    } catch {
      return structuredCloneFallback(DEFAULT_STATE);
    }
  }

  function structuredCloneFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function getTodayRecommendedDay() {
    if (state.tripDate) {
      const now = new Date();
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const parts = state.tripDate.split('-').map(Number);
      if (parts.length === 3 && !parts.some(Number.isNaN)) {
        const tripMid = new Date(parts[0], parts[1] - 1, parts[2]);
        const daysUntil = Math.round((tripMid - todayMid) / 86400000);
        if (daysUntil >= 1 && daysUntil <= 21) {
          return Math.min(21, Math.max(1, 22 - daysUntil));
        }
        if (daysUntil <= 0) return 21;
      }
    }
    for (let d = 1; d <= 21; d++) {
      if (!state.completedDays[d]) return d;
    }
    return 21;
  }

  function getDaysUntilTrip() {
    if (!state.tripDate) return null;
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const parts = state.tripDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const tripMid = new Date(parts[0], parts[1] - 1, parts[2]);
    return Math.round((tripMid - todayMid) / 86400000);
  }

  // ---------- Speech Synthesis ----------
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    const jp = all.filter((v) => (v.lang || '').toLowerCase().startsWith('ja'));
    voices = jp.length ? jp : all;
    renderVoiceSelect();
  }

  function pickJapaneseVoice() {
    if (!('speechSynthesis' in window)) return null;
    const all = window.speechSynthesis.getVoices() || [];
    const pool = all.length ? all : voices;
    if (state.voiceURI) {
      const exact = pool.find((v) => v.voiceURI === state.voiceURI);
      if (exact) return exact;
    }
    const jpVoices = pool.filter((v) => (v.lang || '').toLowerCase().startsWith('ja'));
    return jpVoices.find((v) => v.localService) || jpVoices[0] || null;
  }

  function speakJapanese(text, rateOverride) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('Speech audio is not supported in this browser.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      const chosen = pickJapaneseVoice();
      if (chosen) utter.voice = chosen;
      utter.rate = typeof rateOverride === 'number' ? rateOverride : (state.slowAudio ? 0.75 : 1.0);
      utter.onerror = () => {
        showToast('Audio unavailable on this device — check system Japanese voice.');
      };
      window.speechSynthesis.speak(utter);
    } catch {
      showToast('Could not play Japanese audio here.');
    }
  }

  function renderVoiceSelect() {
    const sel = document.getElementById('setting-voice-select');
    if (!sel) return;
    if (!('speechSynthesis' in window)) {
      sel.innerHTML = '<option value="">Web Speech unavailable</option>';
      return;
    }
    const all = window.speechSynthesis.getVoices() || [];
    const jpVoices = all.filter((v) => (v.lang || '').toLowerCase().startsWith('ja'));
    if (!jpVoices.length) {
      sel.innerHTML = '<option value="">Default Japanese (ja-JP)</option>';
      return;
    }
    sel.innerHTML = jpVoices
      .map((v) => {
        const selected = v.voiceURI === state.voiceURI ? 'selected' : '';
        return `<option value="${esc(v.voiceURI)}" ${selected}>${esc(v.name)} (${esc(v.lang)})</option>`;
      })
      .join('');
  }

  // ---------- Global Controls & Navigation ----------
  function syncHeaderControls() {
    const showYue = state.showYue !== false;
    document.body.classList.toggle('hide-yue', !showYue);
    const yueBtn = document.getElementById('toggle-yue');
    const yueLabel = document.getElementById('yue-state-label');
    if (yueBtn && yueLabel) {
      yueBtn.setAttribute('aria-pressed', String(showYue));
      yueLabel.textContent = showYue ? 'On' : 'Off';
    }

    document.body.classList.toggle('hide-romaji', !!state.hideRomaji);
    const romajiBtn = document.getElementById('toggle-romaji');
    const romajiLabel = document.getElementById('romaji-state-label');
    if (romajiBtn && romajiLabel) {
      romajiBtn.setAttribute('aria-pressed', String(!state.hideRomaji));
      romajiLabel.textContent = state.hideRomaji ? 'Off' : 'On';
    }

    const speedBtn = document.getElementById('toggle-speed');
    const speedLabel = document.getElementById('speed-state-label');
    if (speedBtn && speedLabel) {
      speedBtn.setAttribute('aria-pressed', String(!!state.slowAudio));
      speedLabel.textContent = state.slowAudio ? '0.75×' : '1.0×';
    }
  }

  function switchTab(tabName) {
    const valid = ['plan', 'kana', 'phrases', 'kanji', 'practice'];
    if (!valid.includes(tabName)) tabName = 'plan';
    state.activeTab = tabName;
    saveState();

    document.querySelectorAll('.tab-view').forEach((sec) => {
      const isMatch = sec.id === `view-${tabName}`;
      sec.hidden = !isMatch;
      sec.classList.toggle('is-active', isMatch);
    });

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabName);
    });

    if (tabName === 'plan') renderPlan();
    if (tabName === 'kana') renderKanaTab();
    if (tabName === 'phrases') renderPhrasesTab();
    if (tabName === 'kanji') renderKanjiTab();
    if (tabName === 'practice') renderPracticeTab();

    window.scrollTo(0, 0);
  }

  // ---------- TAB 1: 21-DAY STUDY PLAN ----------
  function updateHeroStats() {
    const doneDays = Object.values(state.completedDays).filter(Boolean).length;
    const basicKanaChars = new Set([...DATA.HIRAGANA, ...DATA.KATAKANA].map((k) => k.char));
    const masteredBasicCount = Object.keys(state.masteredKana).filter(
      (c) => state.masteredKana[c] && basicKanaChars.has(c)
    ).length;
    const masteredKanjiCount = Object.values(state.masteredKanji).filter(Boolean).length;
    const savedPhrasesCount = Object.values(state.savedPhrases).filter(Boolean).length;

    const pct = Math.round((doneDays / 21) * 100);
    document.getElementById('overall-progress-label').textContent = `${doneDays} of 21 days completed`;
    document.getElementById('overall-progress-pct').textContent = `${pct}%`;
    document.getElementById('overall-progress-fill').style.width = `${pct}%`;
    document.getElementById('overall-progress-bar-wrap').setAttribute('aria-valuenow', String(doneDays));

    document.getElementById('stat-days').textContent = `${doneDays}/21`;
    document.getElementById('stat-kana').textContent = `${masteredBasicCount}/92`;
    document.getElementById('stat-kanji').textContent = `${masteredKanjiCount}/${DATA.KANJI.length}`;
    document.getElementById('stat-phrases').textContent = String(savedPhrasesCount);

    const tripPill = document.getElementById('trip-countdown-pill');
    const daysLeft = getDaysUntilTrip();
    if (daysLeft === null) {
      tripPill.classList.remove('is-active');
      tripPill.textContent = 'No trip date set yet';
    } else if (daysLeft > 1) {
      tripPill.classList.add('is-active');
      tripPill.textContent = `${daysLeft} days until Japan`;
    } else if (daysLeft === 1) {
      tripPill.classList.add('is-active');
      tripPill.textContent = '1 day until Japan!';
    } else if (daysLeft === 0) {
      tripPill.classList.add('is-active');
      tripPill.textContent = 'Departure Day!';
    } else {
      tripPill.classList.add('is-active');
      tripPill.textContent = 'Trip in progress / completed';
    }
  }

  function renderPlan() {
    updateHeroStats();

    document.querySelectorAll('[data-week]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.week === String(state.weekFilter));
    });

    const todayRec = getTodayRecommendedDay();
    const listEl = document.getElementById('plan-days-list');
    const filteredDays = DATA.STUDY_PLAN.filter((item) =>
      state.weekFilter === 'all' ? true : String(item.week) === String(state.weekFilter)
    );

    listEl.innerHTML = filteredDays
      .map((item) => {
        const isOpen = state.openDay === item.day;
        const isDone = !!state.completedDays[item.day];
        const isToday = item.day === todayRec;
        const checkedCount = item.tasks.filter((_, idx) => !!state.completedTasks[`${item.day}-${idx}`]).length;

        const classes = ['day-card'];
        if (isOpen) classes.push('is-open');
        if (isDone) classes.push('is-completed');
        if (isToday) classes.push('is-today');

        const tasksHtml = item.tasks
          .map((t, idx) => {
            const taskKey = `${item.day}-${idx}`;
            const checked = !!state.completedTasks[taskKey];
            return `
              <li class="day-task-item ${checked ? 'is-checked' : ''}">
                <label>
                  <input type="checkbox" data-day-task="${esc(taskKey)}" data-day-num="${item.day}" ${checked ? 'checked' : ''}>
                  <span>${esc(t)}</span>
                </label>
              </li>
            `;
          })
          .join('');

        return `
          <article class="${classes.join(' ')}" id="plan-day-${item.day}">
            <button type="button" class="day-summary-btn" data-toggle-day="${item.day}" aria-expanded="${isOpen}">
              <div class="day-summary-left">
                <span class="day-badge">
                  <span class="day-badge-label">Day</span>
                  <span class="day-badge-num">${item.day}</span>
                </span>
                <div class="day-heading-wrap">
                  <div class="day-title-row">
                    <span class="day-title">${esc(item.title)}</span>
                    ${isToday && !isDone ? '<span class="day-tag">Today</span>' : ''}
                    ${isDone ? '<span class="day-tag day-tag-done">Done</span>' : ''}
                  </div>
                  <div class="day-meta">Week ${item.week} · ${esc(item.minutes)} · ${checkedCount}/3 tasks</div>
                </div>
              </div>
              <div class="day-summary-right">
                <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </button>
            <div class="day-body" ${isOpen ? '' : 'hidden'}>
              <p class="day-summary-text">${esc(item.summary)}</p>
              ${item.yue ? `<p class="day-yue yue-text">${esc(item.yue)}</p>` : ''}
              <ul class="day-tasks">${tasksHtml}</ul>
              <div class="day-footer-actions">
                <button type="button" class="btn-primary btn-sm" data-jump-day="${item.day}">${esc(item.jumpAction.label)}</button>
                <button type="button" class="btn-secondary btn-sm ${isDone ? 'is-mastered' : ''}" data-toggle-day-complete="${item.day}">
                  ${isDone ? '✓ Day Completed' : 'Mark Day Complete'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function handleDayJump(dayNum) {
    const dayObj = DATA.STUDY_PLAN.find((d) => d.day === dayNum);
    if (!dayObj || !dayObj.jumpAction) return;
    const act = dayObj.jumpAction;

    if (act.tab === 'kana') {
      state.kanaScript = act.script || 'hiragana';
      state.kanaMode = act.mode || 'learn';
      if (act.learnRow) {
        state.learnRow = act.learnRow;
      }
      activeTraceChars.clear();
      if (Array.isArray(act.rows) && act.rows.length) {
        state.quizRows = act.rows.slice();
      }
      kanaQuizState.currentItem = null;
      switchTab('kana');
    } else if (act.tab === 'phrases') {
      if (act.category) state.phraseCategory = act.category;
      if (act.pattern) {
        state.activePattern = act.pattern;
        state.activePatternChip = 0;
      }
      switchTab('phrases');
    } else if (act.tab === 'kanji') {
      if (act.category) state.kanjiCategory = act.category;
      if (act.mode) state.kanjiMode = act.mode;
      kanjiQuizState.currentItem = null;
      switchTab('kanji');
    } else if (act.tab === 'practice') {
      if (act.scenario) {
        selectScenario(act.scenario);
      }
      switchTab('practice');
    }
  }

  // ---------- TAB 2: KANA TRAINER ----------
  function getActiveKanaList() {
    if (state.kanaScript === 'hiragana') return DATA.HIRAGANA;
    if (state.kanaScript === 'katakana') return DATA.KATAKANA;
    return [...DATA.HIRAGANA_DAKUTEN, ...DATA.KATAKANA_DAKUTEN];
  }

  function getRowOrderForScript(script) {
    if (script === 'dakuten') return ['ga', 'za', 'da', 'ba', 'pa'];
    return ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'n'];
  }

  function updateKanaSummary() {
    const basicKanaChars = new Set([...DATA.HIRAGANA, ...DATA.KATAKANA].map((k) => k.char));
    const masteredBasic = Object.keys(state.masteredKana).filter(
      (c) => state.masteredKana[c] && basicKanaChars.has(c)
    ).length;
    document.getElementById('kana-progress-summary').textContent = `${masteredBasic} / 92 basic kana mastered`;
  }

  function renderKanaTab() {
    updateKanaSummary();

    if (!['learn', 'chart', 'quiz', 'words'].includes(state.kanaMode)) {
      state.kanaMode = 'learn';
    }

    document.querySelectorAll('[data-kana-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.kanaMode === state.kanaMode);
    });
    document.querySelectorAll('[data-script]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.script === state.kanaScript);
    });

    const scriptTabs = document.getElementById('kana-script-tabs');
    scriptTabs.hidden = state.kanaMode === 'words';

    document.getElementById('kana-learn-panel').hidden = state.kanaMode !== 'learn';
    document.getElementById('kana-chart-panel').hidden = state.kanaMode !== 'chart';
    document.getElementById('kana-quiz-panel').hidden = state.kanaMode !== 'quiz';
    document.getElementById('kana-words-panel').hidden = state.kanaMode !== 'words';

    if (state.kanaMode === 'learn') renderKanaLearn();
    if (state.kanaMode === 'chart') renderKanaChart();
    if (state.kanaMode === 'quiz') renderKanaQuiz();
    if (state.kanaMode === 'words') renderWordDrill();
  }

  const BASIC_LEARN_ROWS = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa_n'];
  const DAKUTEN_LEARN_ROWS = ['ga', 'za', 'da', 'ba', 'pa'];

  function getLearnRowOrder(script = state.kanaScript) {
    return script === 'dakuten' ? DAKUTEN_LEARN_ROWS : BASIC_LEARN_ROWS;
  }

  function getLearnRowChars(rowKey, script = state.kanaScript) {
    const lesson = DATA.KANA_ROW_LESSONS && DATA.KANA_ROW_LESSONS[rowKey];
    const targetRows = lesson && Array.isArray(lesson.rows) ? lesson.rows : [rowKey];
    if (script === 'dakuten') {
      return [...DATA.HIRAGANA_DAKUTEN, ...DATA.KATAKANA_DAKUTEN].filter((k) =>
        targetRows.includes(k.row)
      );
    }
    const pool = script === 'katakana' ? DATA.KATAKANA : DATA.HIRAGANA;
    return pool.filter((k) => targetRows.includes(k.row));
  }

  function speakLearnText(text, forceSlow = false) {
    if (!text) return;
    if (forceSlow) {
      speakJapanese(text, 0.75);
    } else {
      speakJapanese(text);
    }
  }

  function initTraceCanvas(canvas) {
    if (!canvas || canvas.dataset.traceBound === '1') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 360;
    canvas.height = 360;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.strokeStyle = '#1C1B18';
    ctx.fillStyle = '#1C1B18';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    canvas.dataset.traceBound = '1';

    let drawing = false;
    let lastPt = null;

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      const logicalW = canvas.width / 2;
      const logicalH = canvas.height / 2;
      return {
        x: ((e.clientX - rect.left) / (rect.width || logicalW)) * logicalW,
        y: ((e.clientY - rect.top) / (rect.height || logicalH)) * logicalH
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      drawing = true;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
      lastPt = getPoint(e);
      ctx.beginPath();
      ctx.arc(lastPt.x, lastPt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#1C1B18';
      ctx.fill();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !lastPt) return;
      e.preventDefault();
      const pt = getPoint(e);
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.strokeStyle = '#1C1B18';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastPt = pt;
    });

    const stopDrawing = () => {
      drawing = false;
      lastPt = null;
    };
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointercancel', stopDrawing);
  }

  function clearTraceCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(2, 0, 0, 2, 0, 0);
  }

  function renderKanaLearn() {
    const panel = document.getElementById('kana-learn-panel');
    if (!panel || !DATA.KANA_ROW_LESSONS) return;

    const rowKeys = getLearnRowOrder(state.kanaScript);
    if (!rowKeys.includes(state.learnRow)) {
      state.learnRow = rowKeys[0];
    }

    const rowKey = state.learnRow;
    const rowIdx = rowKeys.indexOf(rowKey);
    const lesson = DATA.KANA_ROW_LESSONS[rowKey];
    const rowChars = getLearnRowChars(rowKey, state.kanaScript);
    if (!lesson) return;

    const pillsHtml = rowKeys
      .map((rk) => {
        const chars = getLearnRowChars(rk, state.kanaScript);
        const preview = chars
          .slice(0, 5)
          .map((c) => c.char)
          .join('');
        const isRowDone = chars.length > 0 && chars.every((c) => !!state.masteredKana[c.char]);
        const shortName = rk === 'wa_n' ? 'wa/n' : rk;
        return `
          <button
            type="button"
            class="filter-pill learn-row-pill${rk === rowKey ? ' is-active' : ''}${isRowDone ? ' is-row-done' : ''}"
            data-learn-row="${esc(rk)}"
          >
            ${esc(shortName)} · ${esc(preview)}${isRowDone ? ' ✓' : ''}
          </button>
        `;
      })
      .join('');

    const rowSpeechText = rowChars.map((c) => c.char).join('、');

    const cardsHtml = rowChars
      .map((item) => {
        const mastered = !!state.masteredKana[item.char];
        const traceOpen = activeTraceChars.has(item.char);
        const exampleHtml = item.example
          ? `
            <div class="learn-example-row">
              <div>
                <strong style="font-family:var(--font-jp);">${esc(item.example.jp)}</strong>
                <span style="font-size:0.82rem;color:var(--ink-secondary);"><span class="romaji-text">${esc(item.example.romaji)} · </span>${esc(item.example.en)}</span>
              </div>
              <button type="button" class="btn-secondary btn-xs" data-learn-speak="${esc(item.example.jp)}">Speak</button>
            </div>
          `
          : '';

        return `
          <article class="learn-char-card${mastered ? ' is-mastered' : ''}" data-learn-card="${esc(item.char)}">
            <div class="learn-char-head">
              <div class="learn-glyph">${esc(item.char)}</div>
              <div>
                <div class="learn-romaji-title">${esc(item.romaji)}</div>
                ${item.origin ? `<span class="kana-origin-badge yue-text">源於「${esc(item.origin)}」</span>` : ''}
                <div class="learn-sayit-row">
                  ${item.sayIt ? `<span class="learn-sayit">Say: ${esc(item.sayIt)}</span>` : ''}
                  ${item.yue ? `<span class="learn-sayit-yue yue-text">${esc(item.yue)}</span>` : ''}
                </div>
              </div>
            </div>

            ${item.mnemonic ? `<div class="learn-detail-block"><strong>Memory hook:</strong> ${esc(item.mnemonic)}</div>` : ''}
            ${item.strokes ? `<div class="learn-strokes"><strong>Writing:</strong> ${esc(item.strokes)}</div>` : ''}
            ${exampleHtml}

            <div class="learn-card-actions">
              <button type="button" class="btn-secondary btn-xs" data-learn-speak="${esc(item.char)}">Speak</button>
              <button type="button" class="btn-secondary btn-xs" data-learn-speak-slow="${esc(item.char)}">Slow</button>
              <button type="button" class="btn-secondary btn-xs${traceOpen ? ' is-active' : ''}" data-learn-toggle-trace="${esc(item.char)}" aria-expanded="${traceOpen}">${traceOpen ? 'Hide Trace' : 'Trace'}</button>
              <button type="button" class="btn-secondary btn-xs${mastered ? ' is-mastered' : ''}" data-learn-master="${esc(item.char)}">${mastered ? '✓ Mastered' : 'Mark Mastered'}</button>
            </div>

            <div class="trace-pad-panel" data-trace-panel="${esc(item.char)}" ${traceOpen ? '' : 'hidden'}>
              <div class="trace-pad-wrap">
                <span class="trace-guide-char" aria-hidden="true">${esc(item.char)}</span>
                <canvas class="trace-canvas" width="360" height="360" data-trace-canvas="${esc(item.char)}"></canvas>
              </div>
              <div class="trace-pad-controls">
                <span>Trace over the faint guide</span>
                <button type="button" class="btn-text btn-xs" data-trace-clear="${esc(item.char)}">Clear</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    let travelWords = [];
    if (state.kanaScript === 'katakana') {
      travelWords = lesson.katakanaWords || [];
    } else if (state.kanaScript === 'dakuten') {
      travelWords = [...(lesson.hiraganaWords || []), ...(lesson.katakanaWords || [])];
    } else {
      travelWords = lesson.hiraganaWords || [];
    }

    const wordsHtml = travelWords
      .map(
        (w) => `
          <button type="button" class="learn-word-chip" data-learn-speak="${esc(w.jp)}">
            <span class="learn-word-jp">${esc(w.jp)}</span>
            <span class="learn-word-sub"><span class="romaji-text">${esc(w.romaji)} · </span>${esc(w.en)}${w.yue ? `<span class="yue-text"> · ${esc(w.yue)}</span>` : ''}</span>
          </button>
        `
      )
      .join('');

    const nextRowKey = rowIdx >= 0 && rowIdx < rowKeys.length - 1 ? rowKeys[rowIdx + 1] : null;

    panel.innerHTML = `
      <div class="segmented-pills scrollable-pills learn-row-pills" role="tablist" aria-label="Kana row lessons">
        ${pillsHtml}
      </div>

      <section class="learn-banner">
        <div class="learn-banner-top">
          <h3 class="learn-banner-title">${esc(lesson.title)}</h3>
          <div class="learn-banner-actions">
            <button type="button" class="btn-primary btn-sm" data-learn-play-row="${esc(rowSpeechText)}">Play Whole Row</button>
            <button type="button" class="btn-secondary btn-sm" data-learn-play-row-slow="${esc(rowSpeechText)}">Slow (0.75×)</button>
          </div>
        </div>
        <p class="learn-formula">${esc(lesson.formula)}</p>
        <div class="learn-tip">${esc(lesson.tip)}</div>
        ${lesson.yueTip ? `<div class="learn-tip-yue yue-text">${esc(lesson.yueTip)}</div>` : ''}
      </section>

      <div class="learn-cards-grid">
        ${cardsHtml}
      </div>

      ${
        wordsHtml
          ? `
        <section class="learn-words-box">
          <h4 class="card-heading">Real Travel Words Using This Row <span class="yue-text">· 即學即用旅遊詞</span></h4>
          <div class="learn-words-grid">
            ${wordsHtml}
          </div>
        </section>
      `
          : ''
      }

      <div class="learn-footer-actions">
        <button type="button" class="btn-secondary btn-sm" data-learn-quiz-row="${esc(rowKey)}">Quiz Just This Row →</button>
        <button type="button" class="btn-secondary btn-sm" data-learn-quiz-upto="${esc(rowKey)}">Quiz Rows Up To Here →</button>
        ${nextRowKey ? `<button type="button" class="btn-primary btn-sm" data-learn-next-row="${esc(nextRowKey)}">Next Row →</button>` : ''}
      </div>
    `;

    panel.querySelectorAll('.trace-canvas').forEach((canvas) => {
      initTraceCanvas(canvas);
    });
  }

  function renderKanaChart() {
    const grid = document.getElementById('kana-grid');
    const items = getActiveKanaList();

    if (state.kanaScript === 'dakuten') {
      const hRows = ['ga', 'za', 'da', 'ba', 'pa'];
      const renderBlock = (title, subset) => {
        const rowsHtml = hRows
          .map((rowKey) => {
            const rowItems = subset.filter((k) => k.row === rowKey);
            const cells = [0, 1, 2, 3, 4]
              .map((col) => {
                const item = rowItems.find((k) => k.col === col);
                if (!item) return '<div class="kana-empty" aria-hidden="true"></div>';
                const mastered = !!state.masteredKana[item.char];
                return `
                  <button type="button" class="kana-tile ${mastered ? 'is-mastered' : ''}" data-open-kana="${esc(item.char)}">
                    <span class="kana-char">${esc(item.char)}</span>
                    <span class="kana-romaji romaji-text">${esc(item.romaji)}</span>
                  </button>
                `;
              })
              .join('');
            return `<div class="kana-row"><div class="kana-row-label">${esc(rowKey)}</div>${cells}</div>`;
          })
          .join('');
        return `<div class="kana-subblock"><h3 class="card-heading" style="margin:12px 0 8px;">${esc(title)}</h3>${rowsHtml}</div>`;
      };
      grid.innerHTML =
        renderBlock('Hiragana Dakuten & Handakuten', DATA.HIRAGANA_DAKUTEN) +
        renderBlock('Katakana Dakuten & Handakuten', DATA.KATAKANA_DAKUTEN);
      return;
    }

    const rowOrder = getRowOrderForScript(state.kanaScript);
    grid.innerHTML = rowOrder
      .map((rowKey) => {
        const rowItems = items.filter((k) => k.row === rowKey);
        const cells = [0, 1, 2, 3, 4]
          .map((col) => {
            const item = rowItems.find((k) => k.col === col);
            if (!item) return '<div class="kana-empty" aria-hidden="true"></div>';
            const mastered = !!state.masteredKana[item.char];
            return `
              <button type="button" class="kana-tile ${mastered ? 'is-mastered' : ''}" data-open-kana="${esc(item.char)}">
                <span class="kana-char">${esc(item.char)}</span>
                <span class="kana-romaji romaji-text">${esc(item.romaji)}</span>
              </button>
            `;
          })
          .join('');
        return `<div class="kana-row"><div class="kana-row-label">${esc(rowKey)}</div>${cells}</div>`;
      })
      .join('');
  }

  function openKanaModal(char) {
    const allKana = [
      ...DATA.HIRAGANA.map((k) => ({ ...k, scriptName: 'Hiragana' })),
      ...DATA.KATAKANA.map((k) => ({ ...k, scriptName: 'Katakana' })),
      ...DATA.HIRAGANA_DAKUTEN.map((k) => ({ ...k, scriptName: 'Hiragana Dakuten' })),
      ...DATA.KATAKANA_DAKUTEN.map((k) => ({ ...k, scriptName: 'Katakana Dakuten' }))
    ];
    const item = allKana.find((k) => k.char === char);
    if (!item) return;

    currentKanaModalItem = item;
    document.getElementById('kana-modal-script').textContent = item.scriptName;
    document.getElementById('kana-modal-char').textContent = item.char;
    document.getElementById('kana-modal-romaji').textContent = item.romaji;

    const originEl = document.getElementById('kana-modal-origin');
    if (originEl) {
      originEl.textContent = item.origin ? `源於「${item.origin}」` : '';
      originEl.hidden = !item.origin;
    }

    const sayItEl = document.getElementById('kana-modal-sayit');
    if (sayItEl) {
      sayItEl.textContent = item.sayIt || '';
      sayItEl.hidden = !item.sayIt;
    }

    const sayItYueEl = document.getElementById('kana-modal-sayit-yue');
    if (sayItYueEl) {
      sayItYueEl.textContent = item.yue || '';
      sayItYueEl.hidden = !item.yue;
    }

    const strokesEl = document.getElementById('kana-modal-strokes');
    if (strokesEl) {
      strokesEl.textContent = item.strokes ? `Writing: ${item.strokes}` : '';
      strokesEl.hidden = !item.strokes;
    }

    const mnemonicEl = document.getElementById('kana-modal-mnemonic');
    mnemonicEl.textContent = item.mnemonic || `Voiced / p-sound variation pronounced "${item.romaji}".`;

    const exEl = document.getElementById('kana-modal-example');
    if (item.example) {
      exEl.hidden = false;
      exEl.innerHTML = `
        <div>
          <div style="font-family:var(--font-jp);font-weight:700;font-size:1.1rem;">${esc(item.example.jp)}</div>
          <div style="font-size:0.85rem;color:var(--ink-secondary);"><span class="romaji-text">${esc(item.example.romaji)} · </span>${esc(item.example.en)}</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="kana-modal-ex-speak">Speak</button>
      `;
      document.getElementById('kana-modal-ex-speak').addEventListener('click', () => {
        speakJapanese(item.example.jp);
      });
    } else {
      exEl.hidden = true;
    }

    syncKanaMasterButton();
    document.getElementById('kana-detail-modal').hidden = false;
    speakJapanese(item.char);
  }

  function syncKanaMasterButton() {
    if (!currentKanaModalItem) return;
    const btn = document.getElementById('kana-modal-master');
    const isMastered = !!state.masteredKana[currentKanaModalItem.char];
    btn.classList.toggle('is-mastered', isMastered);
    btn.textContent = isMastered ? '✓ Mastered' : 'Mark Mastered';
  }

  // ---------- KANA QUIZ ----------
  function normalizeRomajiInput(val) {
    return String(val || '').trim().toLowerCase().replace(/[^a-z]/g, '');
  }

  function getAcceptedRomaji(item) {
    const base = item.romaji.split(' ')[0].toLowerCase();
    const map = {
      shi: ['shi', 'si'],
      chi: ['chi', 'ti'],
      tsu: ['tsu', 'tu'],
      fu: ['fu', 'hu'],
      ji: ['ji', 'zi', 'di'],
      zu: ['zu', 'du'],
      wo: ['wo', 'o'],
      n: ['n', 'nn', 'm']
    };
    return map[base] || [base];
  }

  function getQuizPool() {
    const items = getActiveKanaList();
    const rowOrder = getRowOrderForScript(state.kanaScript);
    const activeRows = state.quizRows.filter((r) => rowOrder.includes(r));
    const filtered = activeRows.length ? items.filter((k) => activeRows.includes(k.row)) : items;
    if (!state.weakestFirst) return filtered;
    const weak = filtered.filter((k) => !state.masteredKana[k.char] || (state.kanaMissed[k.char] || 0) > 0);
    return weak.length ? weak : filtered;
  }

  function pickNextKanaQuestion() {
    const pool = getQuizPool();
    const prevChar = kanaQuizState.currentItem ? kanaQuizState.currentItem.char : null;
    let candidates = pool.filter((k) => k.char !== prevChar);
    if (!candidates.length) candidates = pool;
    kanaQuizState.currentItem = candidates[Math.floor(Math.random() * candidates.length)];
    kanaQuizState.answered = false;
  }

  function renderKanaQuiz() {
    document.querySelectorAll('[data-quiz-type]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.quizType === state.quizType);
    });
    document.getElementById('quiz-weakest-only').checked = !!state.weakestFirst;

    const rowOrder = getRowOrderForScript(state.kanaScript);
    const chipsContainer = document.getElementById('quiz-row-chips');
    chipsContainer.innerHTML =
      `<button type="button" class="row-chip ${rowOrder.every((r) => state.quizRows.includes(r)) ? 'is-selected' : ''}" data-quiz-row="ALL">All Rows</button>` +
      rowOrder
        .map((r) => {
          const selected = state.quizRows.includes(r);
          return `<button type="button" class="row-chip ${selected ? 'is-selected' : ''}" data-quiz-row="${esc(r)}">${esc(r)}</button>`;
        })
        .join('');

    if (!kanaQuizState.currentItem) pickNextKanaQuestion();

    document.getElementById('quiz-score').textContent = `${kanaQuizState.score} / ${kanaQuizState.total}`;
    document.getElementById('quiz-streak').textContent = String(kanaQuizState.streak);

    const item = kanaQuizState.currentItem;
    const promptBox = document.getElementById('quiz-prompt-box');
    const answerArea = document.getElementById('quiz-answer-area');
    const feedbackEl = document.getElementById('quiz-feedback');
    feedbackEl.textContent = '';
    feedbackEl.className = 'quiz-feedback';

    if (state.quizType === 'listen') {
      promptBox.innerHTML = `
        <button type="button" class="btn-primary" id="quiz-listen-play">Play Sound</button>
        <p class="quiz-subprompt">Tap Play Sound, then pick the matching character.</p>
      `;
      document.getElementById('quiz-listen-play').addEventListener('click', () => speakJapanese(item.char));
    } else {
      promptBox.innerHTML = `
        <div class="quiz-glyph">${esc(item.char)}</div>
        <div class="quiz-subprompt">${state.quizType === 'mc' ? 'Choose the correct reading' : 'Type the romaji reading (e.g. ka, shi, tsu)'}</div>
      `;
    }

    if (state.quizType === 'type') {
      answerArea.innerHTML = `
        <form id="kana-type-form" class="type-form">
          <input type="text" id="kana-type-input" class="text-input" placeholder="Type romaji..." autocomplete="off" autocapitalize="none" spellcheck="false" required>
          <button type="submit" class="btn-primary">Check</button>
        </form>
      `;
      const form = document.getElementById('kana-type-form');
      const input = document.getElementById('kana-type-input');
      input.focus();
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (kanaQuizState.answered) return;
        const guess = normalizeRomajiInput(input.value);
        const accepted = getAcceptedRomaji(item);
        handleKanaAnswer(accepted.includes(guess), item);
      });
    } else {
      const fullPool = getActiveKanaList();
      const distractors = fullPool
        .filter((k) => k.char !== item.char && k.romaji !== item.romaji)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [item, ...distractors].sort(() => Math.random() - 0.5);

      answerArea.innerHTML = `
        <div class="quiz-options-grid">
          ${options
            .map((opt) => {
              const label = state.quizType === 'listen' ? opt.char : opt.romaji.split(' ')[0];
              return `<button type="button" class="quiz-option-btn" data-quiz-choice="${esc(opt.char)}">${esc(label)}</button>`;
            })
            .join('')}
        </div>
      `;
      answerArea.querySelectorAll('[data-quiz-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (kanaQuizState.answered) return;
          const isCorrect = btn.dataset.quizChoice === item.char;
          if (!isCorrect) btn.classList.add('is-wrong');
          answerArea.querySelectorAll('[data-quiz-choice]').forEach((b) => {
            if (b.dataset.quizChoice === item.char) b.classList.add('is-correct');
            b.disabled = true;
          });
          handleKanaAnswer(isCorrect, item);
        });
      });
    }
  }

  function handleKanaAnswer(isCorrect, item) {
    kanaQuizState.answered = true;
    kanaQuizState.total += 1;

    const feedbackEl = document.getElementById('quiz-feedback');
    if (isCorrect) {
      kanaQuizState.score += 1;
      kanaQuizState.streak += 1;
      state.masteredKana[item.char] = true;
      feedbackEl.className = 'quiz-feedback is-good';
      feedbackEl.textContent = `Correct! ${item.char} = "${item.romaji.split(' ')[0]}"`;
      speakJapanese(item.char);
    } else {
      kanaQuizState.streak = 0;
      state.kanaMissed[item.char] = (state.kanaMissed[item.char] || 0) + 1;
      feedbackEl.className = 'quiz-feedback is-bad';
      feedbackEl.textContent = `Not quite — ${item.char} is "${item.romaji.split(' ')[0]}"`;
      speakJapanese(item.char);
    }

    saveState();
    updateKanaSummary();
    updateHeroStats();
    document.getElementById('quiz-score').textContent = `${kanaQuizState.score} / ${kanaQuizState.total}`;
    document.getElementById('quiz-streak').textContent = String(kanaQuizState.streak);

    const feedbackWrap = document.getElementById('quiz-answer-area');
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn-primary';
    nextBtn.style.margin = '14px auto 0';
    nextBtn.style.display = 'flex';
    nextBtn.textContent = 'Next Character →';
    nextBtn.addEventListener('click', () => {
      pickNextKanaQuestion();
      renderKanaQuiz();
    });
    feedbackWrap.appendChild(nextBtn);
  }

  // ---------- KANA WORD DRILL ----------
  function renderWordDrill() {
    const words = DATA.KANA_WORDS;
    const idx = ((state.wordDrillIndex % words.length) + words.length) % words.length;
    state.wordDrillIndex = idx;
    const w = words[idx];
    const card = document.getElementById('word-drill-card');

    card.innerHTML = `
      <span class="word-drill-context">${esc(w.context)} · ${esc(w.script)} (${idx + 1}/${words.length})</span>
      <div class="word-drill-jp">${esc(w.word)}</div>
      <p class="helper-note">Read this real Japanese sign or menu word aloud before revealing its meaning.</p>
      <div class="word-drill-reveal" ${wordDrillRevealed ? '' : 'hidden'}>
        <div style="font-weight:700;font-size:1.1rem;">${esc(w.en)}</div>
        ${w.yue ? `<div class="phrase-yue yue-text" style="margin-top:4px;">${esc(w.yue)}</div>` : ''}
        <div class="romaji-text" style="color:var(--indigo);font-weight:600;margin-top:4px;">${esc(w.romaji)}</div>
      </div>
      <div class="word-drill-actions">
        <button type="button" class="btn-secondary" id="word-drill-speak">Speak (1.0×)</button>
        <button type="button" class="btn-secondary" id="word-drill-slow">Slow (0.75×)</button>
        <button type="button" class="btn-primary" id="word-drill-reveal">${wordDrillRevealed ? 'Hide Meaning' : 'Reveal Meaning'}</button>
      </div>
      <div class="word-drill-actions">
        <button type="button" class="btn-text" id="word-drill-prev">← Previous</button>
        <button type="button" class="btn-text" id="word-drill-next">Next Word →</button>
      </div>
    `;

    document.getElementById('word-drill-speak').addEventListener('click', () => speakJapanese(w.word, 1.0));
    document.getElementById('word-drill-slow').addEventListener('click', () => speakJapanese(w.word, 0.75));
    document.getElementById('word-drill-reveal').addEventListener('click', () => {
      wordDrillRevealed = !wordDrillRevealed;
      renderWordDrill();
    });
    document.getElementById('word-drill-prev').addEventListener('click', () => {
      state.wordDrillIndex = (idx - 1 + words.length) % words.length;
      wordDrillRevealed = false;
      saveState();
      renderWordDrill();
    });
    document.getElementById('word-drill-next').addEventListener('click', () => {
      state.wordDrillIndex = (idx + 1) % words.length;
      wordDrillRevealed = false;
      saveState();
      renderWordDrill();
    });
  }

  // ---------- TAB 3: PHRASEBOOK & 4-PATTERN BUILDER ----------
  function renderPatternBuilder() {
    const tabsEl = document.getElementById('pattern-tabs');
    const outputEl = document.getElementById('pattern-output');
    const chipsEl = document.getElementById('pattern-chips');

    const tpl = DATA.PATTERN_TEMPLATES.find((p) => p.id === state.activePattern) || DATA.PATTERN_TEMPLATES[0];
    state.activePattern = tpl.id;
    const chipIdx = Math.min(state.activePatternChip || 0, tpl.chips.length - 1);
    state.activePatternChip = chipIdx;
    const chip = tpl.chips[chipIdx];
    const built = tpl.build(chip);

    tabsEl.innerHTML = DATA.PATTERN_TEMPLATES.map(
      (p) =>
        `<button type="button" class="filter-pill ${p.id === tpl.id ? 'is-active' : ''}" data-pattern-id="${esc(p.id)}">${esc(p.label)}</button>`
    ).join('');

    outputEl.innerHTML = `
      <div>
        <p class="pattern-jp">${esc(built.jp)}</p>
        <p class="pattern-kana">${esc(built.kana)}</p>
        <p class="pattern-romaji romaji-text">${esc(built.romaji)}</p>
        <p class="pattern-en">${esc(built.en)}</p>
        ${built.yue ? `<p class="phrase-yue yue-text">${esc(built.yue)}</p>` : ''}
      </div>
      <div class="pattern-output-actions">
        <button type="button" class="btn-primary btn-sm" id="pattern-speak-btn">Speak</button>
        <button type="button" class="btn-secondary btn-sm" id="pattern-slow-btn">Slow</button>
        <button type="button" class="btn-secondary btn-sm" id="pattern-show-local-btn">Show Local</button>
      </div>
    `;

    chipsEl.innerHTML = tpl.chips
      .map(
        (c, i) =>
          `<button type="button" class="vocab-chip ${i === chipIdx ? 'is-active' : ''}" data-pattern-chip="${i}">${esc(c.en)}${c.yue ? `<span class="yue-text"> / ${esc(c.yue)}</span>` : ''} · ${esc(c.jp)}</button>`
      )
      .join('');

    document.getElementById('pattern-speak-btn').addEventListener('click', () => speakJapanese(built.jp, 1.0));
    document.getElementById('pattern-slow-btn').addEventListener('click', () => speakJapanese(built.jp, 0.75));
    document.getElementById('pattern-show-local-btn').addEventListener('click', () => openShowLocalModal(built));
  }

  function renderPhrasesTab() {
    renderPatternBuilder();

    document.querySelectorAll('[data-phrase-cat]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.phraseCat === state.phraseCategory);
    });

    const searchInput = document.getElementById('phrase-search');
    if (searchInput.value !== state.phraseSearch) searchInput.value = state.phraseSearch;
    document.getElementById('clear-phrase-search').hidden = !state.phraseSearch.trim();

    const q = state.phraseSearch.trim().toLowerCase();
    const filtered = DATA.PHRASES.filter((p) => {
      if (state.phraseCategory === 'saved' && !state.savedPhrases[p.id]) return false;
      if (state.phraseCategory !== 'all' && state.phraseCategory !== 'saved' && p.category !== state.phraseCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.en.toLowerCase().includes(q) ||
        (p.yue && p.yue.toLowerCase().includes(q)) ||
        p.romaji.toLowerCase().includes(q) ||
        p.kana.toLowerCase().includes(q) ||
        p.jp.toLowerCase().includes(q) ||
        (p.note && p.note.toLowerCase().includes(q))
      );
    });

    document.getElementById('phrases-count-note').textContent =
      filtered.length === 1 ? 'Showing 1 phrase' : `Showing ${filtered.length} phrases`;

    const listEl = document.getElementById('phrases-list');
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="phrase-card" style="grid-column:1/-1;text-align:center;padding:28px;">
          <p style="margin:0 0 8px;font-weight:700;">No matching phrases found.</p>
          <p class="helper-note" style="margin:0;">${
            state.phraseCategory === 'saved'
              ? 'Tap the ★ star button on any phrase card to save it here for quick airport and street access.'
              : 'Try clearing your search or switching to All categories.'
          }</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const saved = !!state.savedPhrases[p.id];
        return `
          <article class="phrase-card" id="phrase-${esc(p.id)}">
            <div class="phrase-top">
              <span class="phrase-cat-badge">${esc(p.category)}</span>
              <button type="button" class="phrase-star-btn ${saved ? 'is-saved' : ''}" data-star-phrase="${esc(p.id)}" aria-label="${saved ? 'Remove from saved' : 'Save phrase'}" aria-pressed="${saved}">
                ${saved ? '★' : '☆'}
              </button>
            </div>
            <div>
              <p class="phrase-jp">${esc(p.jp)}</p>
              <p class="phrase-kana">${esc(p.kana)}</p>
              <p class="phrase-romaji romaji-text">${esc(p.romaji)}</p>
              <p class="phrase-en">${esc(p.en)}</p>
              ${p.yue ? `<p class="phrase-yue yue-text">${esc(p.yue)}</p>` : ''}
            </div>
            <p class="phrase-note">${esc(p.note)}</p>
            <div class="phrase-actions">
              <button type="button" class="btn-secondary btn-xs" data-speak-phrase="${esc(p.id)}" data-rate="1">Speak</button>
              <button type="button" class="btn-secondary btn-xs" data-speak-phrase="${esc(p.id)}" data-rate="0.75">Slow</button>
              <button type="button" class="btn-primary btn-xs" data-local-phrase="${esc(p.id)}">Show Local</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openShowLocalModal(item) {
    currentShowLocalItem = item;
    document.getElementById('show-local-jp').textContent = item.jp;
    document.getElementById('show-local-kana').textContent = item.kana;
    document.getElementById('show-local-en').innerHTML =
      esc(item.en) + (item.yue ? '<span class="yue-text"> · ' + esc(item.yue) + '</span>' : '');
    document.getElementById('show-local-romaji').textContent = item.romaji;
    document.getElementById('show-local-modal').hidden = false;
  }

  // ---------- TAB 4: SURVIVAL KANJI ----------
  function updateKanjiSummary() {
    const count = Object.values(state.masteredKanji).filter(Boolean).length;
    document.getElementById('kanji-progress-summary').textContent = `${count} / ${DATA.KANJI.length} kanji recognized`;
  }

  function getFilteredKanji() {
    if (state.kanjiCategory === 'all') return DATA.KANJI;
    return DATA.KANJI.filter((k) => k.category === state.kanjiCategory);
  }

  function renderKanjiTab() {
    updateKanjiSummary();

    document.querySelectorAll('[data-kanji-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.kanjiMode === state.kanjiMode);
    });
    document.querySelectorAll('[data-kanji-cat]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.kanjiCat === state.kanjiCategory);
    });

    document.getElementById('kanji-cards-panel').hidden = state.kanjiMode !== 'cards';
    document.getElementById('kanji-quiz-panel').hidden = state.kanjiMode !== 'quiz';

    if (state.kanjiMode === 'cards') renderKanjiCards();
    if (state.kanjiMode === 'quiz') renderKanjiQuiz();
  }

  function renderKanjiCards() {
    const grid = document.getElementById('kanji-grid');
    const items = getFilteredKanji();

    grid.innerHTML = items
      .map((k) => {
        const mastered = !!state.masteredKanji[k.id];
        return `
          <article class="kanji-card ${mastered ? 'is-mastered' : ''}">
            <div class="kanji-head">
              <div class="kanji-glyph">${esc(k.char)}</div>
              <div>
                <h3 class="kanji-meaning">${esc(k.meaning)}</h3>
                <p class="kanji-reading">${esc(k.reading)} <span class="romaji-text">· ${esc(k.romaji)}</span></p>
                ${k.yue ? `<p class="kanji-yue yue-text">${esc(k.yue)}</p>` : ''}
              </div>
            </div>
            <p class="kanji-hint">${esc(k.hint)}</p>
            <div class="kanji-example">
              <div>
                <div class="kanji-ex-jp">${esc(k.example.jp)} <span style="font-weight:500;font-size:0.84rem;color:var(--ink-secondary);">(${esc(k.example.kana)})</span></div>
                <div class="kanji-ex-sub"><span class="romaji-text">${esc(k.example.romaji)} · </span>${esc(k.example.en)}</div>
              </div>
              <button type="button" class="btn-secondary btn-xs" data-speak-kanji-ex="${esc(k.id)}">Speak</button>
            </div>
            <div class="kanji-footer">
              <button type="button" class="btn-secondary btn-xs ${mastered ? 'is-mastered' : ''}" data-master-kanji="${esc(k.id)}">
                ${mastered ? '✓ Recognized' : 'Mark Recognized'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function pickNextKanjiQuestion() {
    const pool = getFilteredKanji();
    const prev = kanjiQuizState.currentItem ? kanjiQuizState.currentItem.id : null;
    let candidates = pool.filter((k) => k.id !== prev);
    if (!candidates.length) candidates = pool;
    kanjiQuizState.currentItem = candidates[Math.floor(Math.random() * candidates.length)];
    kanjiQuizState.answered = false;
  }

  function renderKanjiQuiz() {
    if (!kanjiQuizState.currentItem || (state.kanjiCategory !== 'all' && kanjiQuizState.currentItem.category !== state.kanjiCategory)) {
      pickNextKanjiQuestion();
    }

    document.getElementById('kanji-quiz-score').textContent = `${kanjiQuizState.score} / ${kanjiQuizState.total}`;
    document.getElementById('kanji-quiz-streak').textContent = String(kanjiQuizState.streak);

    const item = kanjiQuizState.currentItem;
    document.getElementById('kanji-quiz-prompt').innerHTML = `
      <div class="quiz-glyph">${esc(item.char)}</div>
      <div class="quiz-subprompt">Seen on a real sign: <strong>${esc(item.example.jp)}</strong> — what does this kanji mean?</div>
    `;

    const distractors = DATA.KANJI.filter((k) => k.id !== item.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [item, ...distractors].sort(() => Math.random() - 0.5);

    const ansArea = document.getElementById('kanji-quiz-answers');
    const feedbackEl = document.getElementById('kanji-quiz-feedback');
    feedbackEl.textContent = '';
    feedbackEl.className = 'quiz-feedback';

    ansArea.innerHTML = `
      <div class="quiz-options-grid">
        ${options
          .map(
            (opt) =>
              `<button type="button" class="quiz-option-btn" data-kanji-choice="${esc(opt.id)}">${esc(opt.meaning)}</button>`
          )
          .join('')}
      </div>
    `;

    ansArea.querySelectorAll('[data-kanji-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (kanjiQuizState.answered) return;
        kanjiQuizState.answered = true;
        kanjiQuizState.total += 1;

        const isCorrect = btn.dataset.kanjiChoice === item.id;
        if (!isCorrect) btn.classList.add('is-wrong');
        ansArea.querySelectorAll('[data-kanji-choice]').forEach((b) => {
          if (b.dataset.kanjiChoice === item.id) b.classList.add('is-correct');
          b.disabled = true;
        });

        if (isCorrect) {
          kanjiQuizState.score += 1;
          kanjiQuizState.streak += 1;
          state.masteredKanji[item.id] = true;
          feedbackEl.className = 'quiz-feedback is-good';
          feedbackEl.textContent = `Spot on! ${item.char} = ${item.meaning} (${item.example.jp}: ${item.example.en})`;
        } else {
          kanjiQuizState.streak = 0;
          feedbackEl.className = 'quiz-feedback is-bad';
          feedbackEl.textContent = `${item.char} means "${item.meaning}" — example: ${item.example.jp} (${item.example.en})`;
        }

        speakJapanese(item.example.jp);
        saveState();
        updateKanjiSummary();
        updateHeroStats();
        document.getElementById('kanji-quiz-score').textContent = `${kanjiQuizState.score} / ${kanjiQuizState.total}`;
        document.getElementById('kanji-quiz-streak').textContent = String(kanjiQuizState.streak);

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn-primary';
        nextBtn.style.margin = '14px auto 0';
        nextBtn.style.display = 'flex';
        nextBtn.textContent = 'Next Kanji →';
        nextBtn.addEventListener('click', () => {
          pickNextKanjiQuestion();
          renderKanjiQuiz();
        });
        ansArea.appendChild(nextBtn);
      });
    });
  }

  // ---------- TAB 5: SPEAKING ROLEPLAY ----------
  function selectScenario(id) {
    state.activeScenario = id;
    saveState();
    roleplaySession = {
      scenarioId: id,
      turnIndex: 0,
      history: [],
      turnAnswered: false,
      feedback: null,
      completed: false,
      micResult: ''
    };
  }

  function renderPracticeTab() {
    const doneCount = Object.values(state.completedScenarios).filter(Boolean).length;
    document.getElementById('roleplay-progress-summary').textContent = `${doneCount} / ${DATA.ROLEPLAYS.length} scenarios completed`;

    const selEl = document.getElementById('scenario-selector');
    selEl.innerHTML = DATA.ROLEPLAYS.map((sc) => {
      const isActive = sc.id === state.activeScenario;
      const isDone = !!state.completedScenarios[sc.id];
      return `
        <button type="button" class="scenario-tab-card ${isActive ? 'is-active' : ''}" data-select-scenario="${esc(sc.id)}">
          <div class="scenario-tab-top">
            <span class="scenario-tab-title">${esc(sc.title)}</span>
            ${isDone ? '<span class="scenario-done-badge">✓ Done</span>' : ''}
          </div>
          <span class="scenario-tab-desc">${esc(sc.subtitle)}</span>
        </button>
      `;
    }).join('');

    renderRoleplayPlayer();
  }

  function renderRoleplayPlayer() {
    const sc = DATA.ROLEPLAYS.find((s) => s.id === state.activeScenario) || DATA.ROLEPLAYS[0];
    if (roleplaySession.scenarioId !== sc.id) selectScenario(sc.id);

    const player = document.getElementById('roleplay-player');
    const historyHtml = roleplaySession.history
      .map((entry) => {
        return `
          <div class="chat-bubble chat-${entry.role === 'staff' ? 'staff' : 'user'}">
            <div class="chat-speaker">${entry.role === 'staff' ? 'Staff' : 'You'}</div>
            <p class="chat-jp">${esc(entry.jp)}</p>
            <p class="chat-romaji romaji-text">${esc(entry.romaji)}</p>
            <p class="chat-en">${esc(entry.en)}</p>
            ${entry.yue ? `<p class="chat-yue yue-text">${esc(entry.yue)}</p>` : ''}
            <div class="chat-actions">
              <button type="button" class="btn-secondary btn-xs" data-speak-text="${esc(entry.jp)}">Replay Audio</button>
            </div>
          </div>
        `;
      })
      .join('');

    if (roleplaySession.completed) {
      player.innerHTML = `
        <div class="roleplay-header">
          <div>
            <h3 class="card-heading">${esc(sc.title)} · ${esc(sc.location)}</h3>
            <span class="helper-note" style="margin:0;">4 of 4 turns completed</span>
          </div>
          <button type="button" class="btn-secondary btn-sm" id="btn-restart-scenario">Replay Scenario</button>
        </div>
        <div class="roleplay-history">${historyHtml}</div>
        <div class="roleplay-complete-box">
          <p style="margin:0 0 6px;font-weight:700;font-size:1.05rem;">Scenario Complete — Otsukaresama!</p>
          <p class="helper-note" style="margin:0 0 12px;">Try toggling Romaji off in the top bar and replaying once more from ear and kana alone.</p>
          <button type="button" class="btn-primary btn-sm" id="btn-replay-done">Practice Again</button>
        </div>
      `;
      document.getElementById('btn-restart-scenario').addEventListener('click', () => {
        selectScenario(sc.id);
        renderRoleplayPlayer();
      });
      document.getElementById('btn-replay-done').addEventListener('click', () => {
        selectScenario(sc.id);
        renderRoleplayPlayer();
      });
      return;
    }

    const turn = sc.turns[roleplaySession.turnIndex];
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    const currentStaffHtml = `
      <div class="chat-bubble chat-staff">
        <div class="chat-speaker">Staff (Turn ${roleplaySession.turnIndex + 1} of ${sc.turns.length})</div>
        <p class="chat-jp">${esc(turn.staffJp)}</p>
        <p class="chat-romaji romaji-text">${esc(turn.staffRomaji)}</p>
        <p class="chat-en">${esc(turn.staffEn)}</p>
        ${turn.staffYue ? `<p class="chat-yue yue-text">${esc(turn.staffYue)}</p>` : ''}
        <div class="chat-actions">
          <button type="button" class="btn-primary btn-xs" id="rp-play-staff">Listen (1.0×)</button>
          <button type="button" class="btn-secondary btn-xs" id="rp-play-staff-slow">Slow (0.75×)</button>
        </div>
      </div>
    `;

    const choicesHtml = turn.choices
      .map((ch, idx) => {
        let cls = 'roleplay-choice-btn';
        if (roleplaySession.turnAnswered && ch.isCorrect) cls += ' is-correct';
        return `
          <button type="button" class="${cls}" data-rp-choice="${idx}" ${roleplaySession.turnAnswered ? 'disabled' : ''}>
            <span class="roleplay-choice-jp">${esc(ch.jp)}</span>
            <span class="roleplay-choice-meta"><span class="romaji-text">${esc(ch.romaji)} · </span>${esc(ch.en)}</span>
            ${ch.yue ? `<span class="chat-yue yue-text" style="display:block;font-size:0.8rem;">${esc(ch.yue)}</span>` : ''}
          </button>
        `;
      })
      .join('');

    const correctChoice = turn.choices.find((c) => c.isCorrect);

    player.innerHTML = `
      <div class="roleplay-header">
        <div>
          <h3 class="card-heading">${esc(sc.title)} · ${esc(sc.location)}</h3>
          <span class="helper-note" style="margin:0;">Turn ${roleplaySession.turnIndex + 1} of ${sc.turns.length} — listen, pick your reply, and speak it out loud.</span>
        </div>
        <button type="button" class="btn-secondary btn-sm" id="btn-restart-scenario">Restart</button>
      </div>
      <div class="roleplay-history">
        ${historyHtml}
        ${currentStaffHtml}
      </div>
      <div>
        <div class="control-group-label" style="margin-bottom:8px;">How do you respond?</div>
        <div class="roleplay-choices">${choicesHtml}</div>
      </div>
      ${
        roleplaySession.feedback
          ? `
        <div class="roleplay-feedback-box">
          <div style="font-weight:700;margin-bottom:6px;">${esc(roleplaySession.feedback)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <button type="button" class="btn-secondary btn-xs" id="rp-hear-correct">Hear Reply</button>
            ${
              SpeechRec
                ? '<button type="button" class="btn-secondary btn-xs" id="rp-mic-check">Check Pronunciation (Mic)</button>'
                : '<span style="font-size:0.8rem;color:var(--ink-secondary);">Tip: Repeat the phrase aloud 2× to build speaking muscle memory.</span>'
            }
            <button type="button" class="btn-primary btn-xs" id="rp-next-turn">${
              roleplaySession.turnIndex + 1 >= sc.turns.length ? 'Finish Scenario →' : 'Next Turn →'
            }</button>
          </div>
          ${roleplaySession.micResult ? `<div style="margin-top:8px;font-size:0.84rem;color:var(--indigo);font-weight:600;">${esc(roleplaySession.micResult)}</div>` : ''}
        </div>
      `
          : ''
      }
    `;

    document.getElementById('btn-restart-scenario').addEventListener('click', () => {
      selectScenario(sc.id);
      renderRoleplayPlayer();
    });
    document.getElementById('rp-play-staff').addEventListener('click', () => speakJapanese(turn.staffJp, 1.0));
    document.getElementById('rp-play-staff-slow').addEventListener('click', () => speakJapanese(turn.staffJp, 0.75));

    player.querySelectorAll('[data-rp-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (roleplaySession.turnAnswered) return;
        const idx = Number(btn.dataset.rpChoice);
        const choice = turn.choices[idx];
        if (!choice) return;
        if (choice.isCorrect) {
          roleplaySession.turnAnswered = true;
          roleplaySession.feedback = choice.feedback;
          speakJapanese(choice.jp);
          renderRoleplayPlayer();
        } else {
          btn.classList.add('is-wrong');
          btn.disabled = true;
          showToast(choice.feedback);
        }
      });
    });

    if (roleplaySession.feedback) {
      document.getElementById('rp-hear-correct').addEventListener('click', () => speakJapanese(correctChoice.jp));
      const micBtn = document.getElementById('rp-mic-check');
      if (micBtn && SpeechRec) {
        micBtn.addEventListener('click', () => runMicCheck(correctChoice.jp));
      }
      document.getElementById('rp-next-turn').addEventListener('click', () => {
        roleplaySession.history.push(
          { role: 'staff', jp: turn.staffJp, romaji: turn.staffRomaji, en: turn.staffEn, yue: turn.staffYue || '' },
          { role: 'user', jp: correctChoice.jp, romaji: correctChoice.romaji, en: correctChoice.en, yue: correctChoice.yue || '' }
        );
        if (roleplaySession.turnIndex + 1 >= sc.turns.length) {
          roleplaySession.completed = true;
          state.completedScenarios[sc.id] = true;
          saveState();
          renderPracticeTab();
        } else {
          roleplaySession.turnIndex += 1;
          roleplaySession.turnAnswered = false;
          roleplaySession.feedback = null;
          roleplaySession.micResult = '';
          renderRoleplayPlayer();
        }
      });
    }
  }

  function runMicCheck(targetJp) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Speech recognition is not supported in this browser.');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      showToast('Listening... speak the Japanese reply now.');
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        const cleanTarget = targetJp.replace(/[。、？！\s]/g, '');
        const cleanHeard = transcript.replace(/[。、？！\s]/g, '');
        const overlap = [...cleanHeard].filter((ch) => cleanTarget.includes(ch)).length;
        const score = cleanTarget.length ? Math.round((overlap / cleanTarget.length) * 100) : 0;
        roleplaySession.micResult =
          score >= 50
            ? `Heard: "${transcript}" — nice pronunciation!`
            : `Heard: "${transcript}" — try listening once more and speaking steadily.`;
        renderRoleplayPlayer();
      };
      rec.onerror = () => {
        roleplaySession.micResult = 'Microphone unavailable or denied. Use "Hear Reply" and shadow aloud.';
        renderRoleplayPlayer();
      };
      rec.start();
    } catch {
      showToast('Could not start microphone in this browser.');
    }
  }

  // ---------- SETTINGS & MODALS ----------
  function openSettingsModal() {
    document.getElementById('setting-trip-date').value = state.tripDate || '';
    refreshVoices();
    document.getElementById('settings-modal').hidden = false;
  }

  function closeAllModals() {
    document.getElementById('kana-detail-modal').hidden = true;
    document.getElementById('show-local-modal').hidden = true;
    document.getElementById('settings-modal').hidden = true;
  }

  // ---------- EVENT DELEGATION & INIT ----------
  function bindEvents() {
    // Tab switching
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('brand-home').addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('plan');
    });

    // Header toggles
    const yueToggle = document.getElementById('toggle-yue');
    if (yueToggle) {
      yueToggle.addEventListener('click', () => {
        state.showYue = state.showYue === false ? true : false;
        saveState();
        syncHeaderControls();
        showToast(state.showYue ? 'English + 粵語 teaching enabled' : 'English-only mode (粵語 hidden)');
      });
    }

    document.getElementById('toggle-romaji').addEventListener('click', () => {
      state.hideRomaji = !state.hideRomaji;
      saveState();
      syncHeaderControls();
      showToast(state.hideRomaji ? 'Romaji hidden — pure Japanese reading mode!' : 'Romaji guides shown');
    });

    document.getElementById('toggle-speed').addEventListener('click', () => {
      state.slowAudio = !state.slowAudio;
      saveState();
      syncHeaderControls();
      showToast(state.slowAudio ? 'Audio playback set to Slow (0.75×)' : 'Audio playback set to Natural (1.0×)');
    });

    document.getElementById('open-settings').addEventListener('click', openSettingsModal);
    document.getElementById('btn-set-trip-inline').addEventListener('click', openSettingsModal);

    // Plan filters & actions
    document.querySelectorAll('[data-week]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.weekFilter = btn.dataset.week;
        saveState();
        renderPlan();
      });
    });

    document.getElementById('btn-jump-today').addEventListener('click', () => {
      const rec = getTodayRecommendedDay();
      state.weekFilter = 'all';
      state.openDay = rec;
      saveState();
      renderPlan();
      const target = document.getElementById(`plan-day-${rec}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.getElementById('plan-days-list').addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-day]');
      if (toggleBtn) {
        const dayNum = Number(toggleBtn.dataset.toggleDay);
        state.openDay = state.openDay === dayNum ? null : dayNum;
        saveState();
        renderPlan();
        return;
      }

      const completeBtn = e.target.closest('[data-toggle-day-complete]');
      if (completeBtn) {
        const dayNum = Number(completeBtn.dataset.toggleDayComplete);
        const nextVal = !state.completedDays[dayNum];
        state.completedDays[dayNum] = nextVal;
        const dayObj = DATA.STUDY_PLAN.find((d) => d.day === dayNum);
        if (dayObj) {
          dayObj.tasks.forEach((_, idx) => {
            state.completedTasks[`${dayNum}-${idx}`] = nextVal;
          });
        }
        saveState();
        renderPlan();
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-day]');
      if (jumpBtn) {
        handleDayJump(Number(jumpBtn.dataset.jumpDay));
      }
    });

    document.getElementById('plan-days-list').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-day-task]');
      if (!cb) return;
      const key = cb.dataset.dayTask;
      const dayNum = Number(cb.dataset.dayNum);
      state.completedTasks[key] = cb.checked;
      const dayObj = DATA.STUDY_PLAN.find((d) => d.day === dayNum);
      if (dayObj) {
        const allDone = dayObj.tasks.every((_, idx) => !!state.completedTasks[`${dayNum}-${idx}`]);
        state.completedDays[dayNum] = allDone;
      }
      saveState();
      renderPlan();
    });

    // Kana navigation & chart
    document.querySelectorAll('[data-kana-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kanaMode = btn.dataset.kanaMode;
        saveState();
        renderKanaTab();
      });
    });

    document.querySelectorAll('[data-script]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kanaScript = btn.dataset.script;
        state.quizRows = btn.dataset.script === 'dakuten' ? ['ga', 'za'] : ['a', 'ka'];
        const validRows = getLearnRowOrder(state.kanaScript);
        if (!validRows.includes(state.learnRow)) {
          state.learnRow = validRows[0];
        }
        activeTraceChars.clear();
        kanaQuizState.currentItem = null;
        saveState();
        renderKanaTab();
      });
    });

    const learnPanel = document.getElementById('kana-learn-panel');
    if (learnPanel) {
      learnPanel.addEventListener('click', (e) => {
        const rowBtn = e.target.closest('[data-learn-row]');
        if (rowBtn) {
          state.learnRow = rowBtn.dataset.learnRow;
          activeTraceChars.clear();
          saveState();
          renderKanaLearn();
          return;
        }

        const playRowBtn = e.target.closest('[data-learn-play-row]');
        if (playRowBtn) {
          speakLearnText(playRowBtn.dataset.learnPlayRow, false);
          return;
        }

        const playRowSlowBtn = e.target.closest('[data-learn-play-row-slow]');
        if (playRowSlowBtn) {
          speakLearnText(playRowSlowBtn.dataset.learnPlayRowSlow, true);
          return;
        }

        const speakBtn = e.target.closest('[data-learn-speak]');
        if (speakBtn) {
          speakLearnText(speakBtn.dataset.learnSpeak, false);
          return;
        }

        const speakSlowBtn = e.target.closest('[data-learn-speak-slow]');
        if (speakSlowBtn) {
          speakLearnText(speakSlowBtn.dataset.learnSpeakSlow, true);
          return;
        }

        const traceBtn = e.target.closest('[data-learn-toggle-trace]');
        if (traceBtn) {
          const ch = traceBtn.dataset.learnToggleTrace;
          const card = traceBtn.closest('.learn-char-card');
          if (!card) return;
          const panelEl = card.querySelector('.trace-pad-panel');
          const canvas = card.querySelector('.trace-canvas');
          if (activeTraceChars.has(ch)) {
            activeTraceChars.delete(ch);
            if (panelEl) panelEl.hidden = true;
            traceBtn.classList.remove('is-active');
            traceBtn.setAttribute('aria-expanded', 'false');
            traceBtn.textContent = 'Trace';
          } else {
            activeTraceChars.add(ch);
            if (panelEl) panelEl.hidden = false;
            traceBtn.classList.add('is-active');
            traceBtn.setAttribute('aria-expanded', 'true');
            traceBtn.textContent = 'Hide Trace';
            if (canvas) initTraceCanvas(canvas);
          }
          return;
        }

        const clearBtn = e.target.closest('[data-trace-clear]');
        if (clearBtn) {
          const card = clearBtn.closest('.learn-char-card');
          const canvas = card ? card.querySelector('.trace-canvas') : null;
          if (canvas) clearTraceCanvas(canvas);
          return;
        }

        const masterBtn = e.target.closest('[data-learn-master]');
        if (masterBtn) {
          const ch = masterBtn.dataset.learnMaster;
          const isMastered = !state.masteredKana[ch];
          state.masteredKana[ch] = isMastered;
          saveState();
          updateKanaSummary();
          updateHeroStats();
          const card = masterBtn.closest('.learn-char-card');
          if (card) card.classList.toggle('is-mastered', isMastered);
          masterBtn.classList.toggle('is-mastered', isMastered);
          masterBtn.textContent = isMastered ? '✓ Mastered' : 'Mark Mastered';

          const rowChars = getLearnRowChars(state.learnRow, state.kanaScript);
          const isRowDone = rowChars.length > 0 && rowChars.every((c) => !!state.masteredKana[c.char]);
          const activePill = learnPanel.querySelector('.learn-row-pill.is-active');
          if (activePill) {
            activePill.classList.toggle('is-row-done', isRowDone);
            const preview = rowChars
              .slice(0, 5)
              .map((c) => c.char)
              .join('');
            const shortName = state.learnRow === 'wa_n' ? 'wa/n' : state.learnRow;
            activePill.textContent = `${shortName} · ${preview}${isRowDone ? ' ✓' : ''}`;
          }
          return;
        }

        const quizRowBtn = e.target.closest('[data-learn-quiz-row]');
        if (quizRowBtn) {
          const rk = quizRowBtn.dataset.learnQuizRow;
          const lesson = DATA.KANA_ROW_LESSONS && DATA.KANA_ROW_LESSONS[rk];
          state.quizRows = lesson && Array.isArray(lesson.rows) ? lesson.rows.slice() : [rk];
          state.kanaMode = 'quiz';
          kanaQuizState.currentItem = null;
          saveState();
          renderKanaTab();
          window.scrollTo(0, 0);
          return;
        }

        const quizUpToBtn = e.target.closest('[data-learn-quiz-upto]');
        if (quizUpToBtn) {
          const rk = quizUpToBtn.dataset.learnQuizUpto;
          const rowKeys = getLearnRowOrder(state.kanaScript);
          const idx = Math.max(0, rowKeys.indexOf(rk));
          const collected = [];
          rowKeys.slice(0, idx + 1).forEach((k) => {
            const lesson = DATA.KANA_ROW_LESSONS && DATA.KANA_ROW_LESSONS[k];
            if (lesson && Array.isArray(lesson.rows)) {
              collected.push(...lesson.rows);
            } else {
              collected.push(k);
            }
          });
          state.quizRows = collected;
          state.kanaMode = 'quiz';
          kanaQuizState.currentItem = null;
          saveState();
          renderKanaTab();
          window.scrollTo(0, 0);
          return;
        }

        const nextRowBtn = e.target.closest('[data-learn-next-row]');
        if (nextRowBtn) {
          state.learnRow = nextRowBtn.dataset.learnNextRow;
          activeTraceChars.clear();
          saveState();
          renderKanaLearn();
          window.scrollTo(0, 0);
        }
      });
    }

    document.getElementById('kana-grid').addEventListener('click', (e) => {
      const tile = e.target.closest('[data-open-kana]');
      if (tile) openKanaModal(tile.dataset.openKana);
    });

    // Kana quiz controls
    document.querySelectorAll('[data-quiz-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizType = btn.dataset.quizType;
        saveState();
        renderKanaQuiz();
      });
    });

    document.getElementById('quiz-row-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-quiz-row]');
      if (!chip) return;
      const rowKey = chip.dataset.quizRow;
      const rowOrder = getRowOrderForScript(state.kanaScript);
      if (rowKey === 'ALL') {
        state.quizRows = rowOrder.slice();
      } else {
        if (state.quizRows.includes(rowKey)) {
          if (state.quizRows.length > 1) {
            state.quizRows = state.quizRows.filter((r) => r !== rowKey);
          }
        } else {
          state.quizRows = [...state.quizRows, rowKey];
        }
      }
      kanaQuizState.currentItem = null;
      saveState();
      renderKanaQuiz();
    });

    document.getElementById('quiz-weakest-only').addEventListener('change', (e) => {
      state.weakestFirst = e.target.checked;
      kanaQuizState.currentItem = null;
      saveState();
      renderKanaQuiz();
    });

    document.getElementById('btn-reset-quiz-stats').addEventListener('click', () => {
      kanaQuizState.score = 0;
      kanaQuizState.total = 0;
      kanaQuizState.streak = 0;
      pickNextKanaQuestion();
      renderKanaQuiz();
    });

    // Kana detail modal
    document.getElementById('close-kana-modal').addEventListener('click', closeAllModals);
    document.getElementById('kana-modal-speak').addEventListener('click', () => {
      if (currentKanaModalItem) speakJapanese(currentKanaModalItem.char, 1.0);
    });
    document.getElementById('kana-modal-slow').addEventListener('click', () => {
      if (currentKanaModalItem) speakJapanese(currentKanaModalItem.char, 0.75);
    });
    document.getElementById('kana-modal-master').addEventListener('click', () => {
      if (!currentKanaModalItem) return;
      const ch = currentKanaModalItem.char;
      state.masteredKana[ch] = !state.masteredKana[ch];
      saveState();
      syncKanaMasterButton();
      updateKanaSummary();
      updateHeroStats();
      if (state.kanaMode === 'learn') renderKanaLearn();
      if (state.kanaMode === 'chart') renderKanaChart();
    });

    // Pattern builder & Phrasebook
    document.getElementById('pattern-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pattern-id]');
      if (!btn) return;
      state.activePattern = btn.dataset.patternId;
      state.activePatternChip = 0;
      saveState();
      renderPatternBuilder();
    });

    document.getElementById('pattern-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pattern-chip]');
      if (!chip) return;
      state.activePatternChip = Number(chip.dataset.patternChip);
      saveState();
      renderPatternBuilder();
      const tpl = DATA.PATTERN_TEMPLATES.find((p) => p.id === state.activePattern);
      if (tpl && tpl.chips[state.activePatternChip]) {
        const built = tpl.build(tpl.chips[state.activePatternChip]);
        speakJapanese(built.jp);
      }
    });

    document.getElementById('phrase-search').addEventListener('input', (e) => {
      state.phraseSearch = e.target.value;
      saveState();
      renderPhrasesTab();
    });

    document.getElementById('clear-phrase-search').addEventListener('click', () => {
      state.phraseSearch = '';
      saveState();
      renderPhrasesTab();
    });

    document.getElementById('phrase-category-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-phrase-cat]');
      if (!btn) return;
      state.phraseCategory = btn.dataset.phraseCat;
      saveState();
      renderPhrasesTab();
    });

    document.getElementById('phrases-list').addEventListener('click', (e) => {
      const starBtn = e.target.closest('[data-star-phrase]');
      if (starBtn) {
        const id = starBtn.dataset.starPhrase;
        state.savedPhrases[id] = !state.savedPhrases[id];
        saveState();
        updateHeroStats();
        renderPhrasesTab();
        return;
      }

      const speakBtn = e.target.closest('[data-speak-phrase]');
      if (speakBtn) {
        const phrase = DATA.PHRASES.find((p) => p.id === speakBtn.dataset.speakPhrase);
        if (phrase) speakJapanese(phrase.jp, Number(speakBtn.dataset.rate) || undefined);
        return;
      }

      const localBtn = e.target.closest('[data-local-phrase]');
      if (localBtn) {
        const phrase = DATA.PHRASES.find((p) => p.id === localBtn.dataset.localPhrase);
        if (phrase) openShowLocalModal(phrase);
      }
    });

    // Show local modal
    document.getElementById('close-show-local').addEventListener('click', closeAllModals);
    document.getElementById('show-local-speak').addEventListener('click', () => {
      if (currentShowLocalItem) speakJapanese(currentShowLocalItem.jp, 1.0);
    });
    document.getElementById('show-local-slow').addEventListener('click', () => {
      if (currentShowLocalItem) speakJapanese(currentShowLocalItem.jp, 0.75);
    });

    // Kanji controls
    document.querySelectorAll('[data-kanji-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kanjiMode = btn.dataset.kanjiMode;
        saveState();
        renderKanjiTab();
      });
    });

    document.querySelectorAll('[data-kanji-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kanjiCategory = btn.dataset.kanjiCat;
        kanjiQuizState.currentItem = null;
        saveState();
        renderKanjiTab();
      });
    });

    document.getElementById('kanji-grid').addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak-kanji-ex]');
      if (speakBtn) {
        const k = DATA.KANJI.find((x) => x.id === speakBtn.dataset.speakKanjiEx);
        if (k) speakJapanese(k.example.jp);
        return;
      }

      const masterBtn = e.target.closest('[data-master-kanji]');
      if (masterBtn) {
        const id = masterBtn.dataset.masterKanji;
        state.masteredKanji[id] = !state.masteredKanji[id];
        saveState();
        updateHeroStats();
        renderKanjiTab();
      }
    });

    // Roleplay controls
    document.getElementById('scenario-selector').addEventListener('click', (e) => {
      const card = e.target.closest('[data-select-scenario]');
      if (!card) return;
      selectScenario(card.dataset.selectScenario);
      renderPracticeTab();
    });

    document.getElementById('roleplay-player').addEventListener('click', (e) => {
      const replay = e.target.closest('[data-speak-text]');
      if (replay) speakJapanese(replay.dataset.speakText);
    });

    // Settings modal
    document.getElementById('close-settings-modal').addEventListener('click', closeAllModals);

    document.getElementById('setting-trip-date').addEventListener('change', (e) => {
      state.tripDate = e.target.value;
      saveState();
      renderPlan();
      showToast(state.tripDate ? 'Trip date saved!' : 'Trip date cleared.');
    });

    document.getElementById('clear-trip-date').addEventListener('click', () => {
      state.tripDate = '';
      document.getElementById('setting-trip-date').value = '';
      saveState();
      renderPlan();
      showToast('Trip date cleared.');
    });

    document.getElementById('setting-voice-select').addEventListener('change', (e) => {
      state.voiceURI = e.target.value;
      saveState();
    });

    document.getElementById('btn-test-voice').addEventListener('click', () => {
      speakJapanese('こんにちは！日本へようこそ。');
    });

    document.getElementById('btn-export-progress').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tabi21-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Progress exported as JSON.');
    });

    document.getElementById('input-import-progress').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          state = Object.assign(structuredCloneFallback(DEFAULT_STATE), parsed);
          saveState();
          syncHeaderControls();
          switchTab(state.activeTab);
          closeAllModals();
          showToast('Progress imported!');
        } catch {
          showToast('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (!window.confirm('Reset all 21-day progress, kana mastery, saved phrases, and trip settings?')) return;
      state = structuredCloneFallback(DEFAULT_STATE);
      saveState();
      syncHeaderControls();
      switchTab('plan');
      closeAllModals();
      showToast('Progress reset.');
    });

    // Backdrop & Escape closing
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore SW failure on non-HTTPS local preview or unsupported browsers
      });
    }
  }

  function init() {
    if ('speechSynthesis' in window) {
      refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    }
    syncHeaderControls();
    bindEvents();
    switchTab(state.activeTab || 'plan');
    registerServiceWorker();
  }

  init();
})();
