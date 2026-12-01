(() => {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'ct176_oop_theme',
    WRONG_IDS: 'ct176_oop_wrong_ids',
    CUSTOM_QUESTIONS: 'ct176_oop_custom_questions',
    CUSTOM_CONTEXTS: 'ct176_oop_custom_contexts',
    HISTORY: 'ct176_oop_history',
  };

  const AI_GENERATOR_PROMPT = `Hãy tạo cho tôi 20 câu hỏi trắc nghiệm ôn thi môn Lập trình Hướng đối tượng với Java (chuẩn chương trình CT176), chia đều độ khó (Cơ bản, Trung bình, Nâng cao).
Bao gồm cả câu hỏi lý thuyết và ít nhất 1 bộ Case Study (có lớp cha, lớp con extends, lớp kết tập has-a chứa mảng đối tượng) với các bẫy kinh điển: phạm vi truy cập (private/protected/default cùng & khác package), lỗi constructor sao chép (this = obj, quên super), gọi hàm void trong System.out.println, gọi hàm non-static qua tên lớp, đa hình (upcasting/downcasting gây ClassCastException), đếm biến static, lỗi chỉ số mảng / NullPointerException.

CHỈ trả về DUY NHẤT một khối JSON hợp lệ (không thêm văn bản giải thích ngoài JSON) theo đúng cấu trúc sau:
{
  "contexts": [
    {
      "id": "ctx_ten_case_study",
      "title": "Case Study: Tiêu đề...",
      "subtitle": "Mô tả ngắn các chủ đề kiểm tra",
      "code": "package demo;\\npublic class ... { ... }"
    }
  ],
  "questions": [
    {
      "id": "ai_q1",
      "topic": "Kế thừa & Đa hình",
      "difficulty": "Trung bình",
      "type": "case-study",
      "contextId": "ctx_ten_case_study",
      "question": "Nội dung câu hỏi (dùng dấu backtick \`code\` cho mã nguồn ngắn)...",
      "codeSnippet": "Đoạn code Java riêng của câu hỏi hoặc null nếu không có",
      "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
      "correctIndex": 1,
      "explanation": "Giải thích chi tiết tại sao đáp án đúng và chỉ rõ lỗi sai của 3 đáp án còn lại."
    }
  ]
}`;

  const SAMPLE_IMPORT_JSON = {
    contexts: [
      {
        id: 'ctx_thuvien_demo',
        title: 'Case Study Mở Rộng: Quản lý Thư viện',
        subtitle: 'Package thuvien & app • Private, Static, Constructor',
        code: `package thuvien;\n\npublic class Sach {\n    private String maSach;\n    protected String tenSach;\n    public static int demSach = 0;\n\n    public Sach(String maSach, String tenSach) {\n        this.maSach = maSach;\n        this.tenSach = tenSach;\n        demSach++;\n    }\n\n    public String getMaSach() { return maSach; }\n    public void inThongTin() {\n        System.out.println(maSach + " - " + tenSach);\n    }\n}`
      }
    ],
    questions: [
      {
        id: 'custom_demo_1',
        topic: 'Phạm vi truy cập',
        difficulty: 'Cơ bản',
        type: 'case-study',
        contextId: 'ctx_thuvien_demo',
        question: 'Trong lớp `Main` thuộc `package app` (khác package `thuvien`), câu lệnh nào sau đây HỢP LỆ?',
        codeSnippet: 'Sach s = new Sach("S01", "Java OOP");',
        options: [
          'System.out.println(s.maSach);',
          'System.out.println(s.getMaSach());',
          'System.out.println(s.tenSach);',
          'System.out.println(s.inThongTin());'
        ],
        correctIndex: 1,
        explanation:
          'Đáp án B đúng vì `getMaSach()` là `public` và trả về `String`.\n• A sai vì `maSach` là `private`.\n• C sai vì `tenSach` là `protected` nhưng `Main` khác package và không kế thừa `Sach`.\n• D sai vì `inThongTin()` trả về `void` nên không đặt được trong `System.out.println(...)`.'
      }
    ]
  };

  // ==================== STATE ====================
  const state = {
    allQuestions: [],
    allContexts: {},
    customQuestions: [],
    customContexts: {},
    wrongIds: new Set(),
    history: [],

    // User preferences
    mode: 'practice',      // 'practice' | 'exam'
    viewMode: 'list',      // 'list' | 'focus' (Exact XHH toggle)
    activeDeckId: 'mixed', // 'mixed' | 'theory' | 'wrong' | ctxId
    activeDeckTitle: 'Đề tổng hợp (20 câu)',
    filterTopic: 'all',
    filterDifficulty: 'all',
    questionCount: '20',
    shuffleQ: true,
    shuffleOpt: true,
    deckListCollapsed: false,
    lastSessionIds: new Set(),

    session: null,
  };

  const $ = (id) => document.getElementById(id);

  // ==================== UTILS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatRichText(text) {
    if (!text) return '';
    return escapeHtml(text).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function randomInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
      let val;
      do {
        window.crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return val % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function hasFixedOptionOrder(options) {
    return options.some((o) =>
      /\b(cả\s+[a-d]\s+và\s+[a-d]|cả\s+hai|tất\s+cả\s+(đều|các\s+đáp\s+án)|không\s+(có\s+)?(câu|đáp\s+án)\s+nào)\b/i.test(o)
    );
  }

  function remapExplanationLetters(text, origToNew) {
    if (!text) return '';
    // Split by inline code backticks so Java identifiers inside `...` are never modified
    const parts = String(text).split(/(`[^`]*`)/g);
    const mapLetter = (ch) => origToNew[ch] || ch;

    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) return part; // inside backticks
        return part
          .replace(/(Đáp án\s+)([A-D])\b/g, (_, pre, l) => pre + mapLetter(l))
          .replace(/(•\s*)([A-D])((?:\s*(?:,|và|lẫn)\s*[A-D])*)(?=\s|\.|,|:|$)/g, (_, bullet, first, rest) => {
            const remappedRest = rest.replace(/[A-D]/g, (l) => mapLetter(l));
            return bullet + mapLetter(first) + remappedRest;
          })
          .replace(/(^|[.\n]\s*)([A-D])((?:\s*(?:,|và)\s*[A-D])*)(?=\s+(?:đúng|sai|hợp lệ|vi phạm|gây|bị|tính|không|chỉ|vượt|gọi|ép|nhầm|ngược|đều))/g, (_, pre, first, rest) => {
            const remappedRest = rest.replace(/[A-D]/g, (l) => mapLetter(l));
            return pre + mapLetter(first) + remappedRest;
          });
      })
      .join('');
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function showToast(msg, type = 'info') {
    const box = $('toastContainer');
    const el = document.createElement('div');
    el.className = `toast-item ${type !== 'info' ? `toast-${type}` : ''}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2500);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg, 'success'))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg, 'success');
    } catch {
      showToast('Không thể copy tự động.', 'error');
    }
    document.body.removeChild(ta);
  }

  // ==================== STORAGE & BANK ====================
  function loadPersistedData() {
    applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || 'light');

    try {
      const rawW = JSON.parse(localStorage.getItem(STORAGE_KEYS.WRONG_IDS) || '[]');
      state.wrongIds = new Set(Array.isArray(rawW) ? rawW : []);
    } catch {
      state.wrongIds = new Set();
    }

    try {
      const rawQ = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS) || '[]');
      state.customQuestions = Array.isArray(rawQ) ? rawQ : [];
    } catch {
      state.customQuestions = [];
    }

    try {
      const rawC = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_CONTEXTS) || '{}');
      state.customContexts = rawC && typeof rawC === 'object' ? rawC : {};
    } catch {
      state.customContexts = {};
    }

    try {
      const rawH = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
      state.history = Array.isArray(rawH) ? rawH : [];
    } catch {
      state.history = [];
    }

    rebuildBank();
  }

  function rebuildBank() {
    const decuong = Array.isArray(window.OOP_DECUONG_QUESTIONS)
      ? window.OOP_DECUONG_QUESTIONS.map((q) => ({ ...q, type: q.contextId ? 'case-study' : 'theory', difficulty: q.difficulty || 'Trung bình' }))
      : [];
    const cbcc = Array.isArray(window.OOP_CBCC_QUESTIONS)
      ? window.OOP_CBCC_QUESTIONS.map((q) => ({ ...q, type: q.contextId ? 'case-study' : 'theory', difficulty: q.difficulty || 'Trung bình' }))
      : [];
    const theory = Array.isArray(window.OOP_THEORY_QUESTIONS) ? window.OOP_THEORY_QUESTIONS : [];
    const cases = Array.isArray(window.OOP_CASESTUDY_QUESTIONS) ? window.OOP_CASESTUDY_QUESTIONS : [];

    const ctx1 = window.OOP_DECUONG_CONTEXTS || {};
    const ctx2 = window.OOP_CBCC_CONTEXTS || {};
    const ctx3 = window.OOP_CONTEXTS || {};

    state.allContexts = { ...ctx1, ...ctx2, ...ctx3, ...state.customContexts };
    state.allQuestions = [...decuong, ...cbcc, ...theory, ...cases, ...state.customQuestions];

    const validIds = new Set(state.allQuestions.map((q) => q.id));
    for (const id of [...state.wrongIds]) {
      if (!validIds.has(id)) state.wrongIds.delete(id);
    }
  }

  function saveWrongIds() {
    localStorage.setItem(STORAGE_KEYS.WRONG_IDS, JSON.stringify([...state.wrongIds]));
    updateWrongUI();
  }

  function saveCustomBank() {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(state.customQuestions));
    localStorage.setItem(STORAGE_KEYS.CUSTOM_CONTEXTS, JSON.stringify(state.customContexts));
    rebuildBank();
    populateTopicDropdown();
    renderDeckGrid();
    updateCustomStatusUI();
  }

  function saveHistory() {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history.slice(0, 30)));
  }

  // ==================== THEME ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const lightCss = $('hljs-theme-light');
    const darkCss = $('hljs-theme-dark');
    if (lightCss && darkCss) {
      lightCss.disabled = theme === 'dark';
      darkCss.disabled = theme !== 'dark';
    }
    const icon = $('themeIcon');
    if (icon) {
      icon.innerHTML =
        theme === 'dark'
          ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  // ==================== DECK SELECTOR (Screenshot 2) ====================
  function updateWrongUI() {
    const cnt = state.wrongIds.size;
    $('wrongCountText').textContent = cnt;
    $('btnWrongDeck').classList.toggle('hidden', cnt === 0);
    $('btnClearWrong').classList.toggle('hidden', cnt === 0);
  }

  function updateCustomStatusUI() {
    const cnt = state.customQuestions.length;
    $('customBankStatus').textContent = `Đang có ${cnt} câu tùy chỉnh.`;
    $('btnClearCustomBank').classList.toggle('hidden', cnt === 0);
  }

  function populateTopicDropdown() {
    const select = $('selectTopic');
    const counts = new Map();
    state.allQuestions.forEach((q) => counts.set(q.topic, (counts.get(q.topic) || 0) + 1));

    select.innerHTML = `<option value="all">Tất cả chuyên đề (${state.allQuestions.length} câu)</option>`;
    for (const [topic, cnt] of counts.entries()) {
      const opt = document.createElement('option');
      opt.value = topic;
      opt.textContent = `${topic} (${cnt} câu)`;
      select.appendChild(opt);
    }
    select.value = state.filterTopic;
  }

  function buildDeckList() {
    const theoryCount = state.allQuestions.filter((q) => !q.contextId).length;
    const decks = [
      {
        id: 'mixed',
        title: 'Đề tổng hợp CT176 (Ngẫu nhiên)',
        sub: `${state.allQuestions.length} câu trong kho • Lý thuyết & Case Study`,
      },
      {
        id: 'theory',
        title: 'Lý thuyết & Cú pháp Java',
        sub: `${theoryCount} câu hỏi • Nguyên thủy, OOP, Copy`,
      },
    ];

    Object.values(state.allContexts).forEach((ctx) => {
      const qs = state.allQuestions.filter((q) => q.contextId === ctx.id);
      if (qs.length > 0) {
        decks.push({
          id: ctx.id,
          title: ctx.title,
          sub: `${qs.length} câu hỏi • Split-View Java`,
        });
      }
    });

    return decks;
  }

  function renderDeckGrid() {
    const grid = $('deckGrid');
    const decks = buildDeckList();
    grid.innerHTML = '';

    decks.forEach((d) => {
      const isActive = state.activeDeckId === d.id;
      const card = document.createElement('div');
      card.className = `deck-card ${isActive ? 'active' : ''}`;
      card.innerHTML = `
        <div class="deck-card-info">
          <div class="deck-card-title" title="${escapeHtml(d.title)}">${escapeHtml(d.title)}</div>
          <div class="deck-card-sub">${escapeHtml(d.sub)}</div>
        </div>
        <button type="button" class="deck-btn" data-deck-id="${escapeHtml(d.id)}">
          ${isActive ? 'Đang làm' : 'Làm ngay'}
        </button>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.deck-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        launchDeck(btn.dataset.deckId);
      });
    });

    $('activeDeckBadge').textContent = state.activeDeckTitle;
  }

  function launchDeck(deckId) {
    let pool = [];
    let title = '';
    let isCaseDeck = false;
    let ignoreLimit = false;

    if (deckId === 'mixed') {
      pool = state.allQuestions.filter((q) => {
        if (state.filterTopic !== 'all' && q.topic !== state.filterTopic) return false;
        if (state.filterDifficulty !== 'all' && q.difficulty !== state.filterDifficulty) return false;
        return true;
      });
      title = state.filterTopic === 'all' ? 'Đề tổng hợp CT176' : `Chuyên đề: ${state.filterTopic}`;
    } else if (deckId === 'theory') {
      pool = state.allQuestions.filter((q) => !q.contextId);
      title = 'Lý thuyết & Cú pháp Java';
      ignoreLimit = true;
    } else if (deckId === 'wrong') {
      pool = state.allQuestions.filter((q) => state.wrongIds.has(q.id));
      title = 'Ôn câu hay sai';
      ignoreLimit = true;
    } else if (state.allContexts[deckId]) {
      pool = state.allQuestions.filter((q) => q.contextId === deckId);
      title = state.allContexts[deckId].title;
      isCaseDeck = true;
      ignoreLimit = true;
    }

    if (pool.length === 0) {
      showToast('Không có câu hỏi nào trong bộ đề này!', 'warning');
      return;
    }

    state.activeDeckId = deckId;
    state.activeDeckTitle = title;

    // Auto switch to Focus Split-View when launching a Case Study if user prefers,
    // or keep current viewMode (in List mode we show shared code neatly at top!)
    startSession(pool, {
      deckId,
      title,
      sharedContextId: isCaseDeck ? deckId : null,
      ignoreLimit,
      forceMode: deckId === 'wrong' ? 'practice' : state.mode,
    });
    renderDeckGrid();
  }

  // ==================== SESSION ENGINE ====================
  function startSession(rawPool, { deckId, title, sharedContextId = null, ignoreLimit = false, forceMode = state.mode } = {}) {
    stopTimer();

    let list;
    if (state.shuffleQ) {
      if (!ignoreLimit && state.questionCount !== 'all') {
        const lim = Number(state.questionCount);
        if (lim > 0 && rawPool.length > lim) {
          // Prioritize unseen questions from the previous session so retakes feel genuinely fresh
          const fresh = shuffleArray(rawPool.filter((q) => !state.lastSessionIds.has(q.id)));
          const seen = shuffleArray(rawPool.filter((q) => state.lastSessionIds.has(q.id)));
          list = [...fresh, ...seen].slice(0, lim);
          list = shuffleArray(list);
        } else {
          list = shuffleArray(rawPool);
        }
      } else {
        list = shuffleArray(rawPool);
      }
    } else {
      list = [...rawPool];
      if (!ignoreLimit && state.questionCount !== 'all') {
        const lim = Number(state.questionCount);
        if (lim > 0 && list.length > lim) list = list.slice(0, lim);
      }
    }

    state.lastSessionIds = new Set(list.map((q) => q.id));

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const questions = list.map((q) => {
      const indexed = q.options.map((text, idx) => ({ text, origIdx: idx, isCorrect: idx === q.correctIndex }));
      const shouldShuffleOpts = state.shuffleOpt && !hasFixedOptionOrder(q.options);
      const finalOpts = shouldShuffleOpts ? shuffleArray(indexed) : indexed;

      let explanation = q.explanation;
      if (shouldShuffleOpts) {
        const origToNew = {};
        finalOpts.forEach((opt, newIdx) => {
          origToNew[letters[opt.origIdx]] = letters[newIdx];
        });
        explanation = remapExplanationLetters(q.explanation, origToNew);
      }

      return {
        ...q,
        explanation,
        shuffledOptions: finalOpts.map((o) => o.text),
        shuffledCorrectIndex: finalOpts.findIndex((o) => o.isCorrect),
      };
    });

    const examSeconds = Math.max(300, Math.round(questions.length * 75));

    state.session = {
      deckId,
      title,
      mode: forceMode,
      sharedContextId,
      submitted: false,
      reviewFilter: 'all',
      questions,
      answers: {},
      flags: new Set(),
      currentIndex: 0,
      elapsedSeconds: 0,
      remainingSeconds: forceMode === 'exam' ? examSeconds : 0,
      paused: false,
      timerId: null,
      lastContextId: null,
      codeFontSize: 13,
      codeCollapsed: false,
    };

    $('scoreBanner').style.display = 'none';
    $('filterBar').style.display = 'none';
    $('btnSidebarSubmit').classList.remove('hidden');
    $('btnSidebarSubmit').textContent = forceMode === 'exam' ? 'Nộp bài' : 'Kết thúc & Thống kê';
    $('btnToggleTimer').textContent = 'Tạm dừng';
    $('timerBox').classList.remove('timer-warning');
    $('progressLabelText').textContent = forceMode === 'exam' ? 'Tiến độ (Thi thử)' : 'Tiến độ (Ôn tập)';

    startTimer();
    renderWorkspace();
    renderPalette();
    updateProgress();
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    state.session.timerId = setInterval(() => {
      const s = state.session;
      if (!s || s.submitted || s.paused) return;
      s.elapsedSeconds++;
      if (s.mode === 'exam') {
        s.remainingSeconds--;
        if (s.remainingSeconds <= 0) {
          s.remainingSeconds = 0;
          updateTimerUI();
          stopTimer();
          showToast('Hết giờ làm bài! Tự động nộp bài.', 'warning');
          submitSession();
          return;
        }
      }
      updateTimerUI();
    }, 1000);
  }

  function stopTimer() {
    if (state.session && state.session.timerId) {
      clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
  }

  function updateTimerUI() {
    const s = state.session;
    if (!s) return;
    const sec = s.mode === 'exam' ? s.remainingSeconds : s.elapsedSeconds;
    $('timerDisplay').textContent = formatDuration(sec);
    $('timerBox').classList.toggle('timer-warning', s.mode === 'exam' && s.remainingSeconds <= 120 && !s.submitted);
  }

  // ==================== RENDERING (LIST MODE & FOCUS/SPLIT-VIEW MODE) ====================
  function getFilteredIndices() {
    const s = state.session;
    if (!s) return [];
    const all = s.questions.map((_, i) => i);
    if (!s.submitted || s.reviewFilter === 'all') return all;
    if (s.reviewFilter === 'wrong') return all.filter((i) => s.answers[i] !== undefined && s.answers[i] !== s.questions[i].shuffledCorrectIndex);
    if (s.reviewFilter === 'correct') return all.filter((i) => s.answers[i] === s.questions[i].shuffledCorrectIndex);
    if (s.reviewFilter === 'unanswered') return all.filter((i) => s.answers[i] === undefined);
    if (s.reviewFilter === 'flagged') return all.filter((i) => s.flags.has(i));
    return all;
  }

  function syncCodePanel(contextId, enableSplit) {
    const s = state.session;
    const col = $('questionsColumn');
    const panel = $('caseCodePanel');
    const ctx = contextId ? state.allContexts[contextId] : null;

    if (ctx) {
      panel.classList.remove('hidden');
      col.classList.toggle('split-active', Boolean(enableSplit));
      if (s.lastContextId !== ctx.id) {
        $('caseCodeTitle').textContent = ctx.title;
        $('caseCodeSubtitle').textContent = ctx.subtitle || '';
        const codeEl = $('caseCodeElement');
        codeEl.textContent = ctx.code;
        codeEl.removeAttribute('data-highlighted');
        if (window.hljs) window.hljs.highlightElement(codeEl);
        s.lastContextId = ctx.id;
      }
      applyCodeFontSize();
      updateCodeCollapseUI();
    } else {
      panel.classList.add('hidden');
      col.classList.remove('split-active');
      s.lastContextId = null;
    }
  }

  function buildQuestionCardElement(idx, isFocusMode) {
    const s = state.session;
    const q = s.questions[idx];
    const selectedOpt = s.answers[idx];
    const isAnswered = selectedOpt !== undefined;
    const showFeedback = s.submitted || (s.mode === 'practice' && isAnswered);
    const isFlagged = s.flags.has(idx);
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    const card = document.createElement('article');
    card.id = `q-card-${idx}`;
    let cardCls = 'question-card';
    if (showFeedback && isAnswered) {
      cardCls += selectedOpt === q.shuffledCorrectIndex ? ' status-correct' : ' status-wrong';
    } else if (isFlagged) {
      cardCls += ' flagged';
    }
    card.className = cardCls;

    // Context badge when in List mode on a mixed deck
    let inlineContextHtml = '';
    if (!isFocusMode && !s.sharedContextId && q.contextId && state.allContexts[q.contextId]) {
      const ctx = state.allContexts[q.contextId];
      inlineContextHtml = `
        <details class="snippet-box" style="margin-bottom: 0.9rem;">
          <summary style="padding: 0.5rem 0.85rem; cursor: pointer; font-size: 0.82rem; font-weight: 700; color: var(--primary-text); background: var(--bg-subtle);">
            Xem đoạn code ngữ cảnh: ${escapeHtml(ctx.title)}
          </summary>
          <pre><code class="language-java">${escapeHtml(ctx.code)}</code></pre>
        </details>
      `;
    }

    const snippetHtml =
      q.codeSnippet && q.codeSnippet.trim()
        ? `<div class="snippet-box"><pre><code class="language-java">${escapeHtml(q.codeSnippet)}</code></pre></div>`
        : '';

    const optionsHtml = q.shuffledOptions
      .map((optText, optIdx) => {
        const isSel = selectedOpt === optIdx;
        const isCorr = optIdx === q.shuffledCorrectIndex;
        let cls = 'option-item';
        if (showFeedback) {
          if (isCorr) cls += ' is-correct-answer';
          else if (isSel && !isCorr) cls += ' is-wrong-answer';
        } else if (isSel) {
          cls += ' selected';
        }
        return `
          <button type="button" class="${cls}" data-q-idx="${idx}" data-opt-idx="${optIdx}" ${showFeedback ? 'disabled' : ''}>
            <span class="option-letter">${letters[optIdx] || optIdx + 1}</span>
            <span class="option-text">${formatRichText(optText)}</span>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (showFeedback) {
      const correctLetter = letters[q.shuffledCorrectIndex];
      let fbCls = 'feedback-wrong';
      let fbTitle = `Chưa chính xác • Đáp án đúng là ${correctLetter}`;
      if (!isAnswered) {
        fbCls = 'feedback-unanswered';
        fbTitle = `Chưa trả lời • Đáp án đúng là ${correctLetter}`;
      } else if (selectedOpt === q.shuffledCorrectIndex) {
        fbCls = 'feedback-correct';
        fbTitle = `Chính xác! Đáp án đúng là ${correctLetter}`;
      }
      feedbackHtml = `
        <div class="answer-feedback ${fbCls}">
          <strong>${fbTitle}</strong>\n${formatRichText(q.explanation)}
        </div>
      `;
    }

    const focusNavHtml = isFocusMode
      ? `<div class="focus-nav">
           <button type="button" class="btn btn-secondary" id="btnFocusPrev">&larr; Câu trước</button>
           <span style="font-size: 0.8rem; color: var(--text-muted);">${idx + 1} / ${s.questions.length}</span>
           <button type="button" class="btn btn-primary" id="btnFocusNext">Câu tiếp &rarr;</button>
         </div>`
      : '';

    card.innerHTML = `
      <div class="question-header">
        <div class="question-meta">
          <span class="question-num-tag">Câu ${idx + 1}</span>
          <span class="question-chapter-tag">${escapeHtml(q.topic)}</span>
          <span class="question-chapter-tag">${escapeHtml(q.difficulty || 'Trung bình')}</span>
        </div>
        <button type="button" class="btn-flag ${isFlagged ? 'active' : ''}" data-flag-idx="${idx}">
          ${isFlagged ? '★ Đã đánh dấu' : 'Đánh dấu'}
        </button>
      </div>
      ${inlineContextHtml}
      <div class="question-title">${formatRichText(q.question)}</div>
      ${snippetHtml}
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
      ${focusNavHtml}
    `;

    // Bind option clicks
    card.querySelectorAll('.option-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleSelectOption(Number(btn.dataset.qIdx), Number(btn.dataset.optIdx));
      });
    });

    // Bind flag click
    const flagBtn = card.querySelector('.btn-flag');
    if (flagBtn) {
      flagBtn.addEventListener('click', () => toggleFlag(Number(flagBtn.dataset.flagIdx)));
    }

    // Syntax highlight any code blocks inside card
    if (window.hljs) {
      card.querySelectorAll('pre code').forEach((el) => window.hljs.highlightElement(el));
    }

    return card;
  }

  function renderWorkspace() {
    const s = state.session;
    if (!s) return;

    const container = $('questionsContainer');
    container.innerHTML = '';
    const visible = getFilteredIndices();

    if (visible.length === 0) {
      syncCodePanel(null, false);
      container.innerHTML = `
        <div class="question-card" style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
          Không có câu hỏi nào trong mục lọc này.
        </div>`;
      return;
    }

    if (state.viewMode === 'focus') {
      if (!visible.includes(s.currentIndex)) s.currentIndex = visible[0];
      const q = s.questions[s.currentIndex];
      syncCodePanel(q.contextId, Boolean(q.contextId));

      const card = buildQuestionCardElement(s.currentIndex, true);
      container.appendChild(card);

      const pos = visible.indexOf(s.currentIndex);
      const prevBtn = $('btnFocusPrev');
      const nextBtn = $('btnFocusNext');
      if (prevBtn) {
        prevBtn.disabled = pos <= 0;
        prevBtn.addEventListener('click', () => navigateFocus(-1));
      }
      if (nextBtn) {
        nextBtn.disabled = pos >= visible.length - 1;
        nextBtn.addEventListener('click', () => navigateFocus(1));
      }
    } else {
      // List Mode (Exact XHH Screenshot 1 style!)
      syncCodePanel(s.sharedContextId, false);

      visible.forEach((idx) => {
        container.appendChild(buildQuestionCardElement(idx, false));
      });

      if (!s.submitted) {
        const submitCard = document.createElement('div');
        submitCard.className = 'submit-list-card';
        submitCard.innerHTML = `
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
            Bạn đã trả lời <strong>${Object.keys(s.answers).length}/${s.questions.length}</strong> câu hỏi.
          </p>
          <button type="button" class="btn btn-primary" id="btnBottomSubmit">
            ${s.mode === 'exam' ? 'Nộp bài & Chấm điểm' : 'Kết thúc & Xem thống kê'}
          </button>
        `;
        container.appendChild(submitCard);
        $('btnBottomSubmit').addEventListener('click', confirmSubmit);
      }
    }
  }

  function handleSelectOption(qIdx, optIdx) {
    const s = state.session;
    if (!s || s.submitted) return;
    if (s.mode === 'practice' && s.answers[qIdx] !== undefined) return;

    s.answers[qIdx] = optIdx;
    s.currentIndex = qIdx;
    const q = s.questions[qIdx];

    if (s.mode === 'practice') {
      if (optIdx === q.shuffledCorrectIndex) {
        if (state.wrongIds.has(q.id)) {
          state.wrongIds.delete(q.id);
          saveWrongIds();
        }
      } else {
        state.wrongIds.add(q.id);
        saveWrongIds();
      }
    }

    if (state.viewMode === 'list') {
      // Replace just this single card cleanly without losing scroll position!
      const oldCard = $(`q-card-${qIdx}`);
      if (oldCard) {
        oldCard.replaceWith(buildQuestionCardElement(qIdx, false));
      }
      const bottomSubmit = $('btnBottomSubmit');
      if (bottomSubmit && bottomSubmit.previousElementSibling) {
        bottomSubmit.previousElementSibling.innerHTML = `Bạn đã trả lời <strong>${Object.keys(s.answers).length}/${s.questions.length}</strong> câu hỏi.`;
      }
    } else {
      renderWorkspace();
    }

    renderPalette();
    updateProgress();
  }

  function toggleFlag(qIdx) {
    const s = state.session;
    if (!s) return;
    if (s.flags.has(qIdx)) s.flags.delete(qIdx);
    else s.flags.add(qIdx);

    if (state.viewMode === 'list') {
      const oldCard = $(`q-card-${qIdx}`);
      if (oldCard) oldCard.replaceWith(buildQuestionCardElement(qIdx, false));
    } else {
      renderWorkspace();
    }
    renderPalette();
  }

  function navigateFocus(delta) {
    const s = state.session;
    if (!s) return;
    const visible = getFilteredIndices();
    const pos = visible.indexOf(s.currentIndex);
    const next = pos + delta;
    if (next >= 0 && next < visible.length) {
      s.currentIndex = visible[next];
      renderWorkspace();
      renderPalette();
    }
  }

  function updateProgress() {
    const s = state.session;
    if (!s) return;
    const answered = Object.keys(s.answers).length;
    const total = s.questions.length;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

    $('progressCount').textContent = `${answered}/${total}`;
    $('answeredCountBadge').textContent = `${answered}/${total}`;
    $('mobileProgressBadge').textContent = `${answered}/${total}`;
    $('paletteTitle').textContent = `Danh sách ${total} câu`;
    $('progressBar').style.width = `${pct}%`;
  }

  // ==================== PALETTE ====================
  function renderPalette() {
    const s = state.session;
    if (!s) return;
    const grid = $('paletteGrid');
    grid.innerHTML = '';

    s.questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isAnswered = s.answers[idx] !== undefined;
      const showGrade = s.submitted || (s.mode === 'practice' && isAnswered);

      let cls = 'palette-btn';
      if (state.viewMode === 'focus' && idx === s.currentIndex) cls += ' active';
      if (s.flags.has(idx)) cls += ' flagged';

      if (showGrade && isAnswered) {
        cls += s.answers[idx] === q.shuffledCorrectIndex ? ' result-correct' : ' result-wrong';
      } else if (isAnswered) {
        cls += ' answered';
      }

      btn.className = cls;
      btn.textContent = idx + 1;
      btn.addEventListener('click', () => {
        s.currentIndex = idx;
        if (s.submitted && s.reviewFilter !== 'all') {
          s.reviewFilter = 'all';
          updateFilterButtonsUI();
          renderWorkspace();
        } else if (state.viewMode === 'focus') {
          renderWorkspace();
        } else {
          const target = $(`q-card-${idx}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        renderPalette();
        closeMobileSidebar();
      });
      grid.appendChild(btn);
    });
  }

  function openMobileSidebar() {
    $('quizSidebar').classList.add('drawer-open');
    $('sidebarBackdrop').classList.add('active');
  }

  function closeMobileSidebar() {
    $('quizSidebar').classList.remove('drawer-open');
    $('sidebarBackdrop').classList.remove('active');
  }

  // ==================== SUBMIT & ANALYTICS ====================
  function confirmSubmit() {
    const s = state.session;
    if (!s || s.submitted) return;
    const unanswered = s.questions.length - Object.keys(s.answers).length;
    if (s.mode === 'exam' && unanswered > 0) {
      if (!window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài ngay không?`)) return;
    }
    submitSession();
  }

  function submitSession() {
    const s = state.session;
    if (!s || s.submitted) return;

    stopTimer();
    s.submitted = true;
    s.reviewFilter = 'all';

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const topicStats = {};

    s.questions.forEach((q, idx) => {
      if (!topicStats[q.topic]) topicStats[q.topic] = { topic: q.topic, total: 0, correct: 0 };
      topicStats[q.topic].total++;

      const ans = s.answers[idx];
      if (ans === undefined) {
        unanswered++;
        state.wrongIds.add(q.id);
      } else if (ans === q.shuffledCorrectIndex) {
        correct++;
        topicStats[q.topic].correct++;
        if (state.wrongIds.has(q.id)) state.wrongIds.delete(q.id);
      } else {
        wrong++;
        state.wrongIds.add(q.id);
      }
    });

    saveWrongIds();

    const total = s.questions.length;
    const score10 = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    let grade = 'Cần cố gắng thêm';
    if (pct >= 90) grade = 'Xuất sắc';
    else if (pct >= 80) grade = 'Giỏi';
    else if (pct >= 65) grade = 'Khá';
    else if (pct >= 50) grade = 'Trung bình';

    state.history.unshift({
      date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
      deck: s.title,
      score: score10,
      correct: `${correct}/${total}`,
      duration: formatDuration(s.elapsedSeconds),
    });
    saveHistory();

    $('scoreVal').textContent = score10;
    $('scoreGrade').textContent = `${grade} (${pct}%)`;
    $('statCorrect').textContent = `${correct}/${total}`;
    $('statWrong').textContent = wrong;
    $('statUnanswered').textContent = unanswered;
    $('statTime').textContent = formatDuration(s.elapsedSeconds);
    $('btnRetrySessionWrong').classList.toggle('hidden', wrong + unanswered === 0);

    // Topic breakdown
    const grid = $('topicAnalyticsGrid');
    grid.innerHTML = '';
    Object.values(topicStats)
      .sort((a, b) => a.correct / a.total - b.correct / b.total)
      .forEach((item) => {
        const rate = Math.round((item.correct / item.total) * 100);
        const cls = rate >= 80 ? 'bar-high' : rate >= 50 ? 'bar-mid' : 'bar-low';
        const div = document.createElement('div');
        div.className = 'topic-stat-item';
        div.innerHTML = `
          <div class="topic-stat-top">
            <span>${escapeHtml(item.topic)}</span>
            <span style="font-family: var(--font-mono);">${item.correct}/${item.total} (${rate}%)</span>
          </div>
          <div class="topic-bar-track"><div class="topic-bar-fill ${cls}" style="width: ${rate}%"></div></div>
        `;
        grid.appendChild(div);
      });

    $('scoreBanner').style.display = 'flex';
    $('filterBar').style.display = 'flex';
    $('btnSidebarSubmit').classList.add('hidden');
    updateFilterButtonsUI();

    renderWorkspace();
    renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateFilterButtonsUI() {
    const s = state.session;
    if (!s) return;
    document.querySelectorAll('#filterBar .filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === s.reviewFilter);
    });
  }

  // ==================== CODE PANEL CONTROLS ====================
  function applyCodeFontSize() {
    if (!state.session) return;
    const pre = $('caseCodeElement').parentElement;
    if (pre) pre.style.fontSize = `${state.session.codeFontSize}px`;
  }

  function updateCodeCollapseUI() {
    if (!state.session) return;
    $('caseCodeBody').classList.toggle('hidden', state.session.codeCollapsed);
    $('btnToggleCodeCollapse').textContent = state.session.codeCollapsed ? 'Mở rộng' : 'Thu gọn';
  }

  // ==================== MODALS ====================
  function openModal(id) {
    if (id === 'historyModal') renderHistoryTable();
    if (id === 'importModal') {
      $('importFeedback').classList.add('hidden');
      updateCustomStatusUI();
    }
    $(id).classList.add('active');
  }

  function closeModal(id) {
    $(id).classList.remove('active');
  }

  function closeAllModals() {
    ['settingsModal', 'importModal', 'historyModal'].forEach(closeModal);
    closeMobileSidebar();
  }

  function renderHistoryTable() {
    const tbody = $('historyTableBody');
    if (state.history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">Chưa có lịch sử làm bài.</td></tr>';
      return;
    }
    tbody.innerHTML = state.history
      .map(
        (h, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(h.date)}</td>
        <td>${escapeHtml(h.deck || 'CT176')}</td>
        <td style="font-weight: 700; color: var(--primary);">${escapeHtml(h.score)}</td>
        <td>${escapeHtml(h.correct)}</td>
        <td>${escapeHtml(h.duration)}</td>
      </tr>`
      )
      .join('');
  }

  function handleImportJson() {
    const raw = $('importJsonInput').value.trim();
    const fb = $('importFeedback');
    fb.classList.add('hidden');
    if (!raw) {
      showImportFeedback('Vui lòng dán dữ liệu JSON.', 'wrong');
      return;
    }

    let parsed;
    try {
      const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showImportFeedback(`JSON không hợp lệ: ${err.message}`, 'wrong');
      return;
    }

    let incomingQ = [];
    let incomingC = {};
    if (Array.isArray(parsed)) {
      incomingQ = parsed;
    } else if (parsed && typeof parsed === 'object') {
      if (Array.isArray(parsed.questions)) incomingQ = parsed.questions;
      if (Array.isArray(parsed.contexts)) {
        parsed.contexts.forEach((c) => {
          if (c && c.id && c.code) incomingC[c.id] = c;
        });
      } else if (parsed.contexts && typeof parsed.contexts === 'object') {
        incomingC = parsed.contexts;
      }
    }

    const existingIds = new Set(state.allQuestions.map((q) => q.id));
    const valid = [];
    incomingQ.forEach((q, idx) => {
      if (!q || !q.question || !Array.isArray(q.options) || q.options.length < 2) return;
      const cIdx = Number(q.correctIndex);
      if (!Number.isInteger(cIdx) || cIdx < 0 || cIdx >= q.options.length) return;
      let id = q.id ? String(q.id).trim() : `custom_${Date.now()}_${idx}`;
      if (existingIds.has(id)) id = `${id}_${Date.now().toString().slice(-4)}_${idx}`;
      existingIds.add(id);
      valid.push({
        id,
        topic: q.topic || 'Tùy chỉnh',
        difficulty: q.difficulty || 'Trung bình',
        type: q.contextId ? 'case-study' : (q.type || 'theory'),
        contextId: q.contextId || null,
        question: String(q.question),
        codeSnippet: q.codeSnippet ? String(q.codeSnippet) : null,
        options: q.options.map(String),
        correctIndex: cIdx,
        explanation: q.explanation ? String(q.explanation) : 'Chưa có giải thích chi tiết.',
      });
    });

    if (valid.length === 0) {
      showImportFeedback('Không tìm thấy câu hỏi hợp lệ theo schema.', 'wrong');
      return;
    }

    state.customContexts = { ...state.customContexts, ...incomingC };
    state.customQuestions = [...state.customQuestions, ...valid];
    saveCustomBank();
    $('importJsonInput').value = '';
    const msg = `Đã nhập ${valid.length} câu hỏi thành công!`;
    showImportFeedback(msg, 'correct');
    showToast(msg, 'success');
  }

  function showImportFeedback(msg, kind) {
    const fb = $('importFeedback');
    fb.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
    fb.classList.add(kind === 'correct' ? 'feedback-correct' : 'feedback-wrong');
    fb.textContent = msg;
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $('btnBrandTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $('themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    $('btnOpenSettings').addEventListener('click', () => openModal('settingsModal'));
    $('btnOpenImport').addEventListener('click', () => openModal('importModal'));
    $('btnHistory').addEventListener('click', () => openModal('historyModal'));

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    ['settingsModal', 'importModal', 'historyModal'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });

    // Deck selector collapse & wrong retry
    $('btnToggleDeckList').addEventListener('click', () => {
      state.deckListCollapsed = !state.deckListCollapsed;
      $('deckGrid').classList.toggle('hidden', state.deckListCollapsed);
      $('btnToggleDeckList').textContent = state.deckListCollapsed ? 'Mở rộng' : 'Thu gọn';
    });
    $('btnWrongDeck').addEventListener('click', () => launchDeck('wrong'));

    // Quick Shuffle button on exam bar
    $('btnQuickShuffle').addEventListener('click', () => {
      state.shuffleQ = true;
      if ($('chkShuffleQ')) $('chkShuffleQ').checked = true;
      launchDeck(state.activeDeckId);
      showToast('Đã đảo ngẫu nhiên đề và đáp án!', 'success');
    });

    // View mode toggle (Danh sách / Từng câu - Exact XHH!)
    $('btnViewList').addEventListener('click', () => {
      state.viewMode = 'list';
      $('btnViewList').classList.add('active');
      $('btnViewFocus').classList.remove('active');
      renderWorkspace();
      renderPalette();
    });
    $('btnViewFocus').addEventListener('click', () => {
      state.viewMode = 'focus';
      $('btnViewFocus').classList.add('active');
      $('btnViewList').classList.remove('active');
      renderWorkspace();
      renderPalette();
    });

    // Timer pause/resume
    $('btnToggleTimer').addEventListener('click', () => {
      const s = state.session;
      if (!s || s.submitted) return;
      s.paused = !s.paused;
      $('btnToggleTimer').textContent = s.paused ? 'Tiếp tục' : 'Tạm dừng';
    });

    // Submit & Retake
    $('btnSidebarSubmit').addEventListener('click', confirmSubmit);
    $('btnRetake').addEventListener('click', () => launchDeck(state.activeDeckId));
    $('btnRetrySessionWrong').addEventListener('click', () => {
      const s = state.session;
      if (!s) return;
      const wrongQs = s.questions
        .filter((q, idx) => s.answers[idx] !== q.shuffledCorrectIndex)
        .map((q) => state.allQuestions.find((orig) => orig.id === q.id))
        .filter(Boolean);
      startSession(wrongQs, { deckId: 'wrong', title: 'Làm lại câu sai', ignoreLimit: true, forceMode: 'practice' });
    });

    // Review filter bar
    document.querySelectorAll('#filterBar .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = state.session;
        if (!s) return;
        s.reviewFilter = btn.dataset.filter;
        updateFilterButtonsUI();
        renderWorkspace();
        renderPalette();
      });
    });

    // Settings modal controls
    [$('btnModePractice'), $('btnModeExam')].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        $('btnModePractice').classList.toggle('active', state.mode === 'practice');
        $('btnModeExam').classList.toggle('active', state.mode === 'exam');
      });
    });
    $('btnApplySettings').addEventListener('click', () => {
      state.filterTopic = $('selectTopic').value;
      state.filterDifficulty = $('selectDifficulty').value;
      state.questionCount = $('selectCount').value;
      state.shuffleQ = $('chkShuffleQ').checked;
      state.shuffleOpt = $('chkShuffleOpt').checked;
      closeModal('settingsModal');
      launchDeck(state.activeDeckId);
      showToast('Đã áp dụng cài đặt!', 'success');
    });
    $('btnClearWrong').addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ danh sách câu hay sai?')) return;
      state.wrongIds.clear();
      saveWrongIds();
      showToast('Đã xóa danh sách câu hay sai.', 'info');
    });

    // Code panel controls
    $('btnFontDec').addEventListener('click', () => {
      if (!state.session) return;
      state.session.codeFontSize = Math.max(11, state.session.codeFontSize - 1);
      applyCodeFontSize();
    });
    $('btnFontInc').addEventListener('click', () => {
      if (!state.session) return;
      state.session.codeFontSize = Math.min(18, state.session.codeFontSize + 1);
      applyCodeFontSize();
    });
    $('btnCopyCaseCode').addEventListener('click', () =>
      copyToClipboard($('caseCodeElement').textContent, 'Đã copy mã nguồn Java!')
    );
    $('btnToggleCodeCollapse').addEventListener('click', () => {
      if (!state.session) return;
      state.session.codeCollapsed = !state.session.codeCollapsed;
      updateCodeCollapseUI();
    });

    // Import modal controls
    $('btnCopyPrompt').addEventListener('click', () =>
      copyToClipboard(AI_GENERATOR_PROMPT, 'Đã copy Prompt sinh câu hỏi JSON!')
    );
    $('btnLoadSampleJson').addEventListener('click', () => {
      $('importJsonInput').value = JSON.stringify(SAMPLE_IMPORT_JSON, null, 2);
    });
    $('importFileInput').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => ($('importJsonInput').value = ev.target.result);
      r.readAsText(f, 'UTF-8');
      e.target.value = '';
    });
    $('btnConfirmImport').addEventListener('click', handleImportJson);
    $('btnClearCustomBank').addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ câu hỏi tùy chỉnh?')) return;
      state.customQuestions = [];
      state.customContexts = {};
      saveCustomBank();
      showToast('Đã xóa câu hỏi tùy chỉnh.', 'info');
    });

    // History clear
    $('btnClearHistory').addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ lịch sử làm bài?')) return;
      state.history = [];
      saveHistory();
      renderHistoryTable();
    });

    // Mobile palette drawer
    $('btnMobilePalette').addEventListener('click', openMobileSidebar);
    $('btnCloseSidebar').addEventListener('click', closeMobileSidebar);
    $('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Keyboard shortcuts (active in Focus mode)
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }
      if (['settingsModal', 'importModal', 'historyModal'].some((id) => $(id).classList.contains('active'))) return;
      if (!state.session || state.viewMode !== 'focus') return;

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        e.preventDefault();
        navigateFocus(-1);
      } else if (key === 'arrowright') {
        e.preventDefault();
        navigateFocus(1);
      } else if (key === 'f') {
        e.preventDefault();
        toggleFlag(state.session.currentIndex);
      } else if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key)) {
        const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const optIdx = map[key];
        const q = state.session.questions[state.session.currentIndex];
        if (q && optIdx < q.shuffledOptions.length) {
          handleSelectOption(state.session.currentIndex, optIdx);
        }
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    loadPersistedData();
    populateTopicDropdown();
    updateWrongUI();
    updateCustomStatusUI();
    bindEvents();
    launchDeck('mixed');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
