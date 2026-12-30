(() => {
  const ACTIVE_SUBJECT_KEY = "exam_quiz_active_subject_v1";
  const BANKS = window.QUIZ_BANKS || {};
  const SUBJECT_IDS = Object.keys(BANKS);

  function resolveInitialSubject() {
    const hashId = (window.location.hash || "").replace(/^#/, "").trim();
    if (hashId && BANKS[hashId]) return hashId;
    try {
      const saved = localStorage.getItem(ACTIVE_SUBJECT_KEY);
      if (saved && BANKS[saved]) return saved;
    } catch {
      // Ignore storage errors
    }
    return BANKS.tw ? "tw" : SUBJECT_IDS[0];
  }

  let activeSubjectId = resolveInitialSubject();
  let currentBank = BANKS[activeSubjectId];
  let STORAGE_KEY = currentBank.storageKey;
  let QUESTIONS = currentBank.questions || [];
  let QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

  // --- Persistence ---
  function defaultPersistedState() {
    return {
      statsById: {}, // { [id]: { attempts, correct, wrong, lastWrongAt, wrongChoices: { [text]: count } } }
      mistakeHistory: [] // [{ id, timestamp, chosen, expected }]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersistedState();
      const parsed = JSON.parse(raw);
      return {
        statsById: parsed && typeof parsed.statsById === "object" && parsed.statsById ? parsed.statsById : {},
        mistakeHistory: Array.isArray(parsed && parsed.mistakeHistory) ? parsed.mistakeHistory : []
      };
    } catch {
      return defaultPersistedState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  let persisted = loadState();

  // --- Runtime Session State ---
  let activeTab = "quiz";
  let quizMode = "all"; // "all" | "mcq" | "open" | "interactive" | "mistakes"
  let deck = [];
  let currentIndex = 0;
  let answeredCurrent = false;
  let recallRevealed = false;
  let multiSelected = new Set();
  let orderingSelected = []; // array of pool indices in chosen order
  let sessionCorrect = 0;
  let sessionWrong = 0;
  let sessionMistakes = [];

  // --- Helpers ---
  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(ts) {
    try {
      return new Intl.DateTimeFormat("it-IT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(ts));
    } catch {
      return new Date(ts).toLocaleString();
    }
  }

  function getExpectedText(q) {
    if (q.type === "mcq") {
      return q.options[q.correctIndex];
    }
    if (q.type === "multi") {
      return q.correctIndices.map((idx) => q.options[idx]).join(" · ");
    }
    if (q.type === "matching") {
      return q.pairs.map((p) => `${p.prompt} → ${q.choices[p.answerIndex]}`).join("\n");
    }
    if (q.type === "ordering") {
      return q.correctOrder.map((step, i) => `${i + 1}. ${step}`).join("\n");
    }
    return q.expectedAnswer || "";
  }

  function getQuestionStats(id) {
    return persisted.statsById[id] || {
      attempts: 0,
      correct: 0,
      wrong: 0,
      lastWrongAt: null,
      wrongChoices: {}
    };
  }

  function getQuestionsWithErrors() {
    return QUESTIONS
      .map((q) => ({ question: q, stats: getQuestionStats(q.id) }))
      .filter((entry) => entry.stats.wrong > 0)
      .sort((a, b) => {
        if (b.stats.wrong !== a.stats.wrong) return b.stats.wrong - a.stats.wrong;
        const rateA = a.stats.attempts ? a.stats.wrong / a.stats.attempts : 0;
        const rateB = b.stats.attempts ? b.stats.wrong / b.stats.attempts : 0;
        if (rateB !== rateA) return rateB - rateA;
        return (b.stats.lastWrongAt || 0) - (a.stats.lastWrongAt || 0);
      });
  }

  function recordResult(question, isCorrect, chosenText) {
    const prev = getQuestionStats(question.id);
    const next = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      lastWrongAt: isCorrect ? prev.lastWrongAt : Date.now(),
      wrongChoices: { ...(prev.wrongChoices || {}) }
    };

    const expectedText = getExpectedText(question);

    if (!isCorrect) {
      const label = chosenText && chosenText.trim() ? chosenText.trim() : "(Nessuna risposta / Non ricordata)";
      next.wrongChoices[label] = (next.wrongChoices[label] || 0) + 1;
      persisted.mistakeHistory.unshift({
        id: question.id,
        timestamp: Date.now(),
        chosen: label,
        expected: expectedText
      });
      if (persisted.mistakeHistory.length > 500) {
        persisted.mistakeHistory.length = 500;
      }
      sessionWrong += 1;
      sessionMistakes.push({
        question,
        chosen: label,
        expected: expectedText
      });
    } else {
      sessionCorrect += 1;
    }

    persisted.statsById[question.id] = next;
    saveState();
    updateGlobalStats();
  }

  // --- DOM Refs ---
  const elHeaderEyebrow = document.getElementById("header-eyebrow");
  const elHeaderTitle = document.getElementById("header-title");
  const subjectButtons = Array.from(document.querySelectorAll(".subject-btn"));
  const elTotalAttempts = document.getElementById("stat-total-attempts");
  const elAccuracy = document.getElementById("stat-accuracy");
  const elTotalErrors = document.getElementById("stat-total-errors");
  const elBadgeMostWrong = document.getElementById("badge-most-wrong");
  const elBadgeHistory = document.getElementById("badge-history");
  const elMistakesCountInline = document.getElementById("mistakes-count-inline");
  const elCountAll = document.getElementById("count-all");
  const elCountMcq = document.getElementById("count-mcq");
  const elCountOpen = document.getElementById("count-open");
  const elCountInteractive = document.getElementById("count-interactive");
  const modeButtons = Array.from(document.querySelectorAll(".mode-chip"));
  const elModeMistakes = document.getElementById("mode-mistakes");
  const elBtnReshuffle = document.getElementById("btn-reshuffle");
  const elProgressLabel = document.getElementById("progress-label");
  const elSessionOk = document.getElementById("session-ok");
  const elSessionErr = document.getElementById("session-err");
  const elProgressFill = document.getElementById("progress-fill");
  const elProgressBarWrap = document.getElementById("progress-bar-wrap");
  const elQuizCard = document.getElementById("quiz-card");
  const elMostWrongList = document.getElementById("most-wrong-list");
  const elHistoryList = document.getElementById("history-list");
  const elBtnPracticeMistakes = document.getElementById("btn-practice-mistakes");
  const elBtnResetHistory = document.getElementById("btn-reset-history");
  const elResetConfirmBar = document.getElementById("reset-confirm-bar");
  const elBtnConfirmReset = document.getElementById("btn-confirm-reset");
  const elBtnCancelReset = document.getElementById("btn-cancel-reset");

  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = {
    quiz: document.getElementById("panel-quiz"),
    "most-wrong": document.getElementById("panel-most-wrong"),
    history: document.getElementById("panel-history")
  };

  // --- Mode Counts & Subject Switching ---
  function initSubjectCounts() {
    for (const id of SUBJECT_IDS) {
      const el = document.getElementById(`subj-count-${id}`);
      if (el && BANKS[id]) {
        el.textContent = String((BANKS[id].questions || []).length);
      }
    }
  }

  function initModeCounts() {
    const nAll = QUESTIONS.length;
    const nMcq = QUESTIONS.filter((q) => q.section === "mcq").length;
    const nOpen = QUESTIONS.filter((q) => q.section === "open").length;
    const nInteractive = QUESTIONS.filter((q) => q.section === "interactive").length;

    elCountAll.textContent = String(nAll);
    elCountMcq.textContent = String(nMcq);
    elCountOpen.textContent = String(nOpen);
    elCountInteractive.textContent = String(nInteractive);

    const btnMcq = document.getElementById("mode-mcq");
    const btnOpen = document.getElementById("mode-open");
    const btnInteractive = document.getElementById("mode-interactive");
    if (btnMcq) btnMcq.hidden = nMcq === 0;
    if (btnOpen) btnOpen.hidden = nOpen === 0;
    if (btnInteractive) btnInteractive.hidden = nInteractive === 0;
  }

  function switchSubject(subjectId) {
    if (!BANKS[subjectId]) return;
    activeSubjectId = subjectId;
    currentBank = BANKS[subjectId];
    STORAGE_KEY = currentBank.storageKey;
    QUESTIONS = currentBank.questions || [];
    QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
    persisted = loadState();

    try {
      localStorage.setItem(ACTIVE_SUBJECT_KEY, subjectId);
    } catch {
      // Ignore storage errors
    }

    if (window.location.hash !== `#${subjectId}`) {
      history.replaceState(null, "", `#${subjectId}`);
    }

    elHeaderEyebrow.textContent = currentBank.eyebrow;
    elHeaderTitle.textContent = currentBank.title;
    document.title = `Quiz Esame — ${currentBank.eyebrow}`;

    subjectButtons.forEach((btn) => {
      const isTarget = btn.getAttribute("data-subject") === subjectId;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-pressed", String(isTarget));
    });

    elResetConfirmBar.hidden = true;
    initModeCounts();
    updateGlobalStats();
    startSession("all");
    if (activeTab === "most-wrong") renderMostWrong();
    if (activeTab === "history") renderHistory();
  }

  // --- Deck Management ---
  function buildDeck(mode) {
    let source = QUESTIONS;
    if (mode === "mistakes") {
      source = getQuestionsWithErrors().map((e) => e.question);
    } else if (mode === "mcq" || mode === "open" || mode === "interactive") {
      source = QUESTIONS.filter((q) => q.section === mode);
    }

    return shuffle(source).map((q) => {
      if (q.type === "mcq") {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        return {
          question: q,
          shuffledOptions: q.noShuffle ? indexedOptions : shuffle(indexedOptions)
        };
      }
      if (q.type === "multi") {
        const correctSet = new Set(q.correctIndices);
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: correctSet.has(idx)
        }));
        return {
          question: q,
          shuffledOptions: q.noShuffle ? indexedOptions : shuffle(indexedOptions)
        };
      }
      if (q.type === "matching") {
        const indexedChoices = q.choices.map((text, origIdx) => ({ text, origIdx }));
        return {
          question: q,
          shuffledPairs: shuffle(q.pairs),
          shuffledChoices: q.choices.length > 2 ? shuffle(indexedChoices) : indexedChoices
        };
      }
      if (q.type === "ordering") {
        const pool = shuffle([...q.correctOrder, ...(q.distractors || [])]);
        return {
          question: q,
          shuffledPool: pool
        };
      }
      return { question: q, shuffledOptions: [] };
    });
  }

  function startSession(mode) {
    quizMode = mode;
    deck = buildDeck(mode);
    currentIndex = 0;
    answeredCurrent = false;
    recallRevealed = false;
    multiSelected = new Set();
    orderingSelected = [];
    sessionCorrect = 0;
    sessionWrong = 0;
    sessionMistakes = [];

    modeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-mode") === mode);
    });
    renderQuiz();
  }

  // --- Rendering ---
  function updateGlobalStats() {
    let totalAttempts = 0;
    let totalCorrect = 0;
    let totalErrors = 0;

    for (const q of QUESTIONS) {
      const s = getQuestionStats(q.id);
      totalAttempts += s.attempts;
      totalCorrect += s.correct;
      totalErrors += s.wrong;
    }

    elTotalAttempts.textContent = String(totalAttempts);
    elTotalErrors.textContent = String(totalErrors);
    elAccuracy.textContent =
      totalAttempts > 0 ? `${Math.round((totalCorrect / totalAttempts) * 100)}%` : "—";

    const wrongQuestionsCount = getQuestionsWithErrors().length;
    elMistakesCountInline.textContent = String(wrongQuestionsCount);
    elModeMistakes.disabled = wrongQuestionsCount === 0;
    elBtnPracticeMistakes.disabled = wrongQuestionsCount === 0;

    if (wrongQuestionsCount > 0) {
      elBadgeMostWrong.hidden = false;
      elBadgeMostWrong.textContent = String(wrongQuestionsCount);
    } else {
      elBadgeMostWrong.hidden = true;
    }

    const historyCount = persisted.mistakeHistory.length;
    if (historyCount > 0) {
      elBadgeHistory.hidden = false;
      elBadgeHistory.textContent = String(historyCount);
    } else {
      elBadgeHistory.hidden = true;
    }

    elBtnResetHistory.disabled = totalAttempts === 0 && historyCount === 0;
  }

  function updateProgress() {
    const total = deck.length;
    const shown = Math.min(currentIndex + 1, total);
    const completed = currentIndex + (answeredCurrent ? 1 : 0);

    elSessionOk.textContent = `${sessionCorrect} ${sessionCorrect === 1 ? "giusta" : "giuste"}`;
    elSessionErr.textContent = `${sessionWrong} ${sessionWrong === 1 ? "sbagliata" : "sbagliate"}`;

    if (total === 0) {
      elProgressLabel.textContent = "Nessuna domanda selezionata";
      elProgressFill.style.width = "0%";
      elProgressBarWrap.setAttribute("aria-valuemax", "0");
      elProgressBarWrap.setAttribute("aria-valuenow", "0");
      return;
    }

    if (currentIndex >= total) {
      elProgressLabel.textContent = `Sessione completata (${total} di ${total})`;
      elProgressFill.style.width = "100%";
      elProgressBarWrap.setAttribute("aria-valuemax", String(total));
      elProgressBarWrap.setAttribute("aria-valuenow", String(total));
      return;
    }

    elProgressLabel.textContent = `Domanda ${shown} di ${total}`;
    const pct = Math.round((completed / total) * 100);
    elProgressFill.style.width = `${pct}%`;
    elProgressBarWrap.setAttribute("aria-valuemax", String(total));
    elProgressBarWrap.setAttribute("aria-valuenow", String(completed));
  }

  function getTypeBadge(type) {
    switch (type) {
      case "multi":
        return `<span class="tag tag--warn">Risposta multipla</span>`;
      case "recall":
        return `<span class="tag tag--warn">Domanda aperta</span>`;
      case "matching":
        return `<span class="tag tag--warn">Collegamento</span>`;
      case "ordering":
        return `<span class="tag tag--warn">Ordinamento</span>`;
      default:
        return "";
    }
  }

  function renderQuiz() {
    updateProgress();

    if (deck.length === 0) {
      elQuizCard.innerHTML = `
        <div class="empty-state">
          <h3>Nessuna domanda con errori</h3>
          <p>Non hai ancora sbagliato nessuna domanda. Inizia con tutte le ${QUESTIONS.length} domande in ordine casuale!</p>
          <div class="summary-actions">
            <button type="button" class="btn btn-primary" id="btn-fallback-all">Avvia quiz completo</button>
          </div>
        </div>
      `;
      const btn = document.getElementById("btn-fallback-all");
      if (btn) btn.addEventListener("click", () => startSession("all"));
      return;
    }

    if (currentIndex >= deck.length) {
      renderSummary();
      return;
    }

    const item = deck[currentIndex];
    const q = item.question;
    const stats = getQuestionStats(q.id);

    const pastErrorBadge =
      stats.wrong > 0
        ? `<span class="tag tag--err">Sbagliata ${stats.wrong} ${stats.wrong === 1 ? "volta" : "volte"} in passato</span>`
        : "";

    let hintHtml = "";
    let bodyHtml = "";

    if (q.type === "mcq") {
      bodyHtml = `
        <div class="options-list" role="group" aria-label="Opzioni di risposta">
          ${item.shuffledOptions
            .map(
              (opt, idx) => `
            <button type="button" class="option-btn" data-opt-index="${idx}">
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt.text)}</span>
              <span class="option-status" aria-hidden="true"></span>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    } else if (q.type === "multi") {
      hintHtml = `<p class="question-hint">Seleziona tutte le opzioni corrette (anche più di una), poi premi «Conferma risposta».</p>`;
      bodyHtml = `
        <div class="options-list" role="group" aria-label="Opzioni di risposta multipla">
          ${item.shuffledOptions
            .map(
              (opt, idx) => `
            <button type="button" class="option-btn" data-opt-index="${idx}" aria-pressed="false">
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt.text)}</span>
              <span class="option-status" aria-hidden="true"></span>
            </button>
          `
            )
            .join("")}
        </div>
        <div class="submit-row" id="multi-submit-row">
          <span class="item-time" id="multi-selected-count">0 opzioni selezionate</span>
          <button type="button" class="btn btn-primary" id="btn-confirm-multi" disabled>Conferma risposta</button>
        </div>
      `;
    } else if (q.type === "matching") {
      hintHtml = `<p class="question-hint">Abbina ogni voce all'opzione corretta tramite i menu a tendina.</p>`;
      bodyHtml = `
        <div class="matching-list">
          ${item.shuffledPairs
            .map(
              (pair, pIdx) => `
            <div class="matching-row" data-pair-index="${pIdx}">
              <label class="matching-prompt" for="match-select-${pIdx}">${escapeHtml(pair.prompt)}</label>
              <select id="match-select-${pIdx}" class="matching-select" data-pair-index="${pIdx}">
                <option value="">— Seleziona —</option>
                ${item.shuffledChoices
                  .map(
                    (c) => `<option value="${c.origIdx}">${escapeHtml(c.text)}</option>`
                  )
                  .join("")}
              </select>
              <div class="matching-feedback" hidden></div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="submit-row" id="matching-submit-row">
          <span class="item-time" id="matching-filled-count">0 / ${item.shuffledPairs.length} abbinamenti completati</span>
          <button type="button" class="btn btn-primary" id="btn-confirm-matching" disabled>Conferma collegamenti</button>
        </div>
      `;
    } else if (q.type === "ordering") {
      const hasDistractors = (q.distractors || []).length > 0;
      hintHtml = `<p class="question-hint">Clicca le voci qui sotto nell'ordine corretto (${q.correctOrder.length} fasi${hasDistractors ? ", escludendo quelle non pertinenti" : ""}). Clicca una voce inserita per rimuoverla.</p>`;
      bodyHtml = `
        <p class="ordering-section-label">Ordine selezionato (<span id="ordering-count">0</span> / ${q.correctOrder.length})</p>
        <div class="ordering-selected-box" id="ordering-selected-box"></div>
        <p class="ordering-section-label">Fasi disponibili</p>
        <div class="ordering-pool" id="ordering-pool"></div>
        <div class="submit-row" id="ordering-submit-row">
          <div class="confirm-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-ordering-undo" disabled>Annulla ultimo</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-ordering-clear" disabled>Svuota</button>
          </div>
          <button type="button" class="btn btn-primary" id="btn-confirm-ordering" disabled>Conferma ordine</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="recall-box">
          <label for="recall-input" class="stat-label">Prova a scrivere o formulare a mente la risposta, poi verifica:</label>
          <textarea id="recall-input" class="recall-input" placeholder="Scrivi i punti chiave della tua risposta (opzionale)..."></textarea>
          <div>
            <button type="button" class="btn btn-primary" id="btn-reveal-recall">Mostra soluzione</button>
          </div>
          <div id="recall-reveal-area" hidden></div>
        </div>
      `;
    }

    elQuizCard.innerHTML = `
      <div class="question-meta">
        <span class="tag">${escapeHtml(q.topic)}</span>
        <span class="tag tag--neutral">Domanda #${q.id}</span>
        ${getTypeBadge(q.type)}
        ${pastErrorBadge}
      </div>
      <h2 class="question-text">${escapeHtml(q.question)}</h2>
      ${hintHtml}
      ${bodyHtml}
      <div id="feedback-area"></div>
      <div class="card-footer" id="card-footer" hidden>
        <button type="button" class="btn btn-primary" id="btn-next-question">
          ${currentIndex === deck.length - 1 ? "Vedi riepilogo" : "Prossima domanda →"}
        </button>
      </div>
    `;

    // Wire interactions
    if (q.type === "mcq") {
      elQuizCard.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt-index"));
          handleMcqAnswer(idx);
        });
      });
    } else if (q.type === "multi") {
      elQuizCard.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt-index"));
          toggleMultiOption(idx);
        });
      });
      document.getElementById("btn-confirm-multi").addEventListener("click", handleMultiConfirm);
    } else if (q.type === "matching") {
      const selects = Array.from(elQuizCard.querySelectorAll(".matching-select"));
      const confirmBtn = document.getElementById("btn-confirm-matching");
      const countEl = document.getElementById("matching-filled-count");
      const updateMatchingState = () => {
        const filled = selects.filter((s) => s.value !== "").length;
        countEl.textContent = `${filled} / ${selects.length} abbinamenti completati`;
        confirmBtn.disabled = filled < selects.length;
      };
      selects.forEach((s) => s.addEventListener("change", updateMatchingState));
      confirmBtn.addEventListener("click", handleMatchingConfirm);
    } else if (q.type === "ordering") {
      renderOrderingUI();
      document.getElementById("btn-ordering-undo").addEventListener("click", () => {
        if (answeredCurrent || orderingSelected.length === 0) return;
        orderingSelected.pop();
        renderOrderingUI();
      });
      document.getElementById("btn-ordering-clear").addEventListener("click", () => {
        if (answeredCurrent || orderingSelected.length === 0) return;
        orderingSelected = [];
        renderOrderingUI();
      });
      document.getElementById("btn-confirm-ordering").addEventListener("click", handleOrderingConfirm);
    } else {
      const revealBtn = document.getElementById("btn-reveal-recall");
      if (revealBtn) revealBtn.addEventListener("click", handleRecallReveal);
    }

    const nextBtn = document.getElementById("btn-next-question");
    if (nextBtn) nextBtn.addEventListener("click", goToNextQuestion);
  }

  // --- Single MCQ ---
  function handleMcqAnswer(selectedIndex) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;
    const chosenOpt = item.shuffledOptions[selectedIndex];
    const isCorrect = Boolean(chosenOpt && chosenOpt.isCorrect);

    recordResult(q, isCorrect, chosenOpt ? chosenOpt.text : "");
    updateProgress();

    const buttons = elQuizCard.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = item.shuffledOptions[idx];
      const statusEl = btn.querySelector(".option-status");
      if (opt.isCorrect) {
        btn.classList.add("is-correct");
        statusEl.textContent = "✓ Corretta";
      } else if (idx === selectedIndex) {
        btn.classList.add("is-wrong");
        statusEl.textContent = "✗ Sbagliata";
      }
    });

    showFeedback(isCorrect, q.explanation);
  }

  // --- Multi-answer MCQ ---
  function toggleMultiOption(idx) {
    if (answeredCurrent) return;
    if (multiSelected.has(idx)) {
      multiSelected.delete(idx);
    } else {
      multiSelected.add(idx);
    }

    const btn = elQuizCard.querySelector(`.option-btn[data-opt-index="${idx}"]`);
    if (btn) {
      const isSel = multiSelected.has(idx);
      btn.classList.toggle("is-selected", isSel);
      btn.setAttribute("aria-pressed", String(isSel));
    }

    const countEl = document.getElementById("multi-selected-count");
    const confirmBtn = document.getElementById("btn-confirm-multi");
    if (countEl) {
      const n = multiSelected.size;
      countEl.textContent = `${n} ${n === 1 ? "opzione selezionata" : "opzioni selezionate"}`;
    }
    if (confirmBtn) {
      confirmBtn.disabled = multiSelected.size === 0;
    }
  }

  function handleMultiConfirm() {
    if (answeredCurrent || multiSelected.size === 0) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;

    let allRight = true;
    item.shuffledOptions.forEach((opt, idx) => {
      const chosen = multiSelected.has(idx);
      if (chosen !== opt.isCorrect) allRight = false;
    });

    const chosenTexts = Array.from(multiSelected)
      .sort((a, b) => a - b)
      .map((idx) => item.shuffledOptions[idx].text)
      .join(" · ");

    recordResult(q, allRight, chosenTexts);
    updateProgress();

    const submitRow = document.getElementById("multi-submit-row");
    if (submitRow) submitRow.hidden = true;

    const buttons = elQuizCard.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      btn.classList.remove("is-selected");
      const opt = item.shuffledOptions[idx];
      const chosen = multiSelected.has(idx);
      const statusEl = btn.querySelector(".option-status");
      if (opt.isCorrect && chosen) {
        btn.classList.add("is-correct");
        statusEl.textContent = "✓ Corretta";
      } else if (opt.isCorrect && !chosen) {
        btn.classList.add("is-missed");
        statusEl.textContent = "! Mancante";
      } else if (!opt.isCorrect && chosen) {
        btn.classList.add("is-wrong");
        statusEl.textContent = "✗ Sbagliata";
      }
    });

    showFeedback(allRight, q.explanation);
  }

  // --- Matching ---
  function handleMatchingConfirm() {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;
    const selects = Array.from(elQuizCard.querySelectorAll(".matching-select"));

    let allRight = true;
    const chosenSummary = [];

    selects.forEach((selectEl, pIdx) => {
      selectEl.disabled = true;
      const pair = item.shuffledPairs[pIdx];
      const chosenOrigIdx = Number(selectEl.value);
      const row = selectEl.closest(".matching-row");
      const fb = row.querySelector(".matching-feedback");
      const isPairRight = chosenOrigIdx === pair.answerIndex;

      chosenSummary.push(`${pair.prompt} → ${q.choices[chosenOrigIdx]}`);

      fb.hidden = false;
      if (isPairRight) {
        row.classList.add("is-correct");
        fb.textContent = "✓ Corretto";
      } else {
        allRight = false;
        row.classList.add("is-wrong");
        fb.textContent = `✗ Corretto: ${q.choices[pair.answerIndex]}`;
      }
    });

    const submitRow = document.getElementById("matching-submit-row");
    if (submitRow) submitRow.hidden = true;

    recordResult(q, allRight, chosenSummary.join("\n"));
    updateProgress();
    showFeedback(allRight, q.explanation);
  }

  // --- Ordering ---
  function renderOrderingUI() {
    const item = deck[currentIndex];
    const q = item.question;
    const selectedBox = document.getElementById("ordering-selected-box");
    const poolBox = document.getElementById("ordering-pool");
    const countEl = document.getElementById("ordering-count");
    const undoBtn = document.getElementById("btn-ordering-undo");
    const clearBtn = document.getElementById("btn-ordering-clear");
    const confirmBtn = document.getElementById("btn-confirm-ordering");

    countEl.textContent = String(orderingSelected.length);
    undoBtn.disabled = answeredCurrent || orderingSelected.length === 0;
    clearBtn.disabled = answeredCurrent || orderingSelected.length === 0;
    confirmBtn.disabled = answeredCurrent || orderingSelected.length !== q.correctOrder.length;

    if (orderingSelected.length === 0) {
      selectedBox.innerHTML = `<p class="ordering-placeholder">Clicca le fasi disponibili qui sotto nell'ordine corretto...</p>`;
    } else {
      selectedBox.innerHTML = orderingSelected
        .map((poolIdx, pos) => {
          const text = item.shuffledPool[poolIdx];
          let cls = "ordering-item";
          if (answeredCurrent) {
            cls += text === q.correctOrder[pos] ? " is-correct" : " is-wrong";
          }
          return `
            <button type="button" class="${cls}" data-selected-pos="${pos}" ${answeredCurrent ? "disabled" : ""}>
              <span class="ordering-badge">${pos + 1}</span>
              <span class="option-text">${escapeHtml(text)}</span>
            </button>
          `;
        })
        .join("");

      if (!answeredCurrent) {
        selectedBox.querySelectorAll(".ordering-item").forEach((btn) => {
          btn.addEventListener("click", () => {
            const pos = Number(btn.getAttribute("data-selected-pos"));
            orderingSelected.splice(pos, 1);
            renderOrderingUI();
          });
        });
      }
    }

    const selectedSet = new Set(orderingSelected);
    const remaining = item.shuffledPool
      .map((text, poolIdx) => ({ text, poolIdx }))
      .filter((entry) => !selectedSet.has(entry.poolIdx));

    if (remaining.length === 0) {
      poolBox.innerHTML = `<p class="ordering-placeholder">Tutte le voci sono state inserite.</p>`;
    } else {
      poolBox.innerHTML = remaining
        .map(
          (entry) => `
          <button type="button" class="ordering-item" data-pool-idx="${entry.poolIdx}" ${
            answeredCurrent || orderingSelected.length >= q.correctOrder.length ? "disabled" : ""
          }>
            <span class="option-key">+</span>
            <span class="option-text">${escapeHtml(entry.text)}</span>
          </button>
        `
        )
        .join("");

      if (!answeredCurrent) {
        poolBox.querySelectorAll(".ordering-item").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (orderingSelected.length >= q.correctOrder.length) return;
            const poolIdx = Number(btn.getAttribute("data-pool-idx"));
            orderingSelected.push(poolIdx);
            renderOrderingUI();
          });
        });
      }
    }
  }

  function handleOrderingConfirm() {
    const item = deck[currentIndex];
    const q = item.question;
    if (answeredCurrent || orderingSelected.length !== q.correctOrder.length) return;
    answeredCurrent = true;

    const chosenSteps = orderingSelected.map((poolIdx) => item.shuffledPool[poolIdx]);
    const isCorrect = chosenSteps.every((step, i) => step === q.correctOrder[i]);

    renderOrderingUI();
    const submitRow = document.getElementById("ordering-submit-row");
    if (submitRow) submitRow.hidden = true;

    const chosenFormatted = chosenSteps.map((s, i) => `${i + 1}. ${s}`).join("\n");
    recordResult(q, isCorrect, chosenFormatted);
    updateProgress();
    showFeedback(isCorrect, q.explanation);
  }

  // --- Recall / Open-ended ---
  function handleRecallReveal() {
    if (recallRevealed || answeredCurrent) return;
    recallRevealed = true;

    const item = deck[currentIndex];
    const q = item.question;
    const revealBtn = document.getElementById("btn-reveal-recall");
    const revealArea = document.getElementById("recall-reveal-area");
    if (revealBtn) revealBtn.hidden = true;

    revealArea.hidden = false;
    revealArea.innerHTML = `
      <div class="recall-answer-reveal">
        <p class="recall-answer-label">Soluzione di riferimento</p>
        <p class="recall-answer-value">${escapeHtml(q.expectedAnswer)}</p>
      </div>
      <div class="self-grade-row">
        <button type="button" class="btn btn-ok" id="btn-recall-ok">✓ L'ho saputa</button>
        <button type="button" class="btn btn-danger" id="btn-recall-err">✗ L'ho sbagliata</button>
      </div>
    `;

    document.getElementById("btn-recall-ok").addEventListener("click", () => handleRecallGrade(true));
    document.getElementById("btn-recall-err").addEventListener("click", () => handleRecallGrade(false));
  }

  function handleRecallGrade(isCorrect) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;
    const inputEl = document.getElementById("recall-input");
    const userText = inputEl ? inputEl.value : "";
    if (inputEl) inputEl.disabled = true;

    const okBtn = document.getElementById("btn-recall-ok");
    const errBtn = document.getElementById("btn-recall-err");
    if (okBtn) okBtn.disabled = true;
    if (errBtn) errBtn.disabled = true;

    recordResult(q, isCorrect, userText);
    updateProgress();
    showFeedback(isCorrect, q.explanation);
  }

  // --- Feedback & Navigation ---
  function showFeedback(isCorrect, explanation) {
    const feedbackArea = document.getElementById("feedback-area");
    const footer = document.getElementById("card-footer");

    feedbackArea.innerHTML = `
      <div class="feedback-box ${isCorrect ? "feedback-box--ok" : "feedback-box--err"}">
        <p class="feedback-title">${isCorrect ? "✓ Risposta corretta" : "✗ Risposta sbagliata — salvata nello storico"}</p>
        <p class="feedback-explanation">${escapeHtml(explanation)}</p>
      </div>
    `;
    footer.hidden = false;
    const nextBtn = document.getElementById("btn-next-question");
    if (nextBtn) nextBtn.focus();
  }

  function goToNextQuestion() {
    if (!answeredCurrent) return;
    currentIndex += 1;
    answeredCurrent = false;
    recallRevealed = false;
    multiSelected = new Set();
    orderingSelected = [];
    renderQuiz();
  }

  // --- Summary, Most Wrong & History ---
  function renderSummary() {
    const total = deck.length;
    const pct = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
    const hasMistakesInSession = sessionMistakes.length > 0;
    const totalWrongQuestions = getQuestionsWithErrors().length;

    const mistakesHtml = hasMistakesInSession
      ? `
        <div class="summary-mistakes">
          <h3>Errori di questa sessione (${sessionMistakes.length})</h3>
          <div class="stack-list">
            ${sessionMistakes
              .map(
                (m) => `
              <div class="card item-card">
                <p class="item-question">#${m.question.id} · ${escapeHtml(m.question.question)}</p>
                <div class="answer-compare">
                  <div class="answer-line answer-line--wrong"><strong>Tua risposta:</strong> ${escapeHtml(m.chosen)}</div>
                  <div class="answer-line answer-line--correct"><strong>Corretta:</strong> ${escapeHtml(m.expected)}</div>
                </div>
                <p class="item-explanation">${escapeHtml(m.question.explanation)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : `<p class="empty-state">Nessun errore in questa sessione. Ottimo lavoro!</p>`;

    elQuizCard.innerHTML = `
      <div class="summary-header">
        <p class="eyebrow">Sessione terminata</p>
        <p class="summary-score-big">${sessionCorrect} / ${total} (${pct}%)</p>
        <p class="section-subtitle">Ogni nuovo tentativo rimescola sia l'ordine delle domande sia l'ordine delle opzioni.</p>
        <div class="summary-actions">
          <button type="button" class="btn btn-primary" id="btn-summary-restart">Ricomincia questa modalità</button>
          <button type="button" class="btn btn-ghost" id="btn-summary-restart-all">Tutte le domande (${QUESTIONS.length})</button>
          ${
            totalWrongQuestions > 0
              ? `<button type="button" class="btn btn-danger-outline" id="btn-summary-mistakes">Ripassa le ${totalWrongQuestions} con errori</button>`
              : ""
          }
        </div>
      </div>
      ${mistakesHtml}
    `;

    document.getElementById("btn-summary-restart").addEventListener("click", () => startSession(quizMode));
    document.getElementById("btn-summary-restart-all").addEventListener("click", () => startSession("all"));
    const btnMistakes = document.getElementById("btn-summary-mistakes");
    if (btnMistakes) {
      btnMistakes.addEventListener("click", () => startSession("mistakes"));
    }
  }

  function renderMostWrong() {
    const entries = getQuestionsWithErrors();
    if (entries.length === 0) {
      elMostWrongList.innerHTML = `
        <div class="card empty-state">
          <h3>Nessun errore registrato</h3>
          <p>Quando sbaglierai una domanda, apparirà qui in classifica con il conteggio degli errori.</p>
        </div>
      `;
      return;
    }

    elMostWrongList.innerHTML = entries
      .map(({ question: q, stats }, rank) => {
        const expected = getExpectedText(q);
        const accuracyPct = stats.attempts > 0 ? Math.round((stats.correct / stats.attempts) * 100) : 0;

        let topWrongChoice = "";
        let topWrongCount = 0;
        for (const [choice, count] of Object.entries(stats.wrongChoices || {})) {
          if (count > topWrongCount) {
            topWrongCount = count;
            topWrongChoice = choice;
          }
        }

        return `
          <article class="card item-card">
            <div class="item-card-top">
              <div>
                <span class="tag tag--err">#${rank + 1} · ${stats.wrong} ${stats.wrong === 1 ? "errore" : "errori"}</span>
                <span class="tag tag--neutral">${accuracyPct}% corrette (${stats.correct}/${stats.attempts})</span>
                <span class="tag">${escapeHtml(q.topic)}</span>
              </div>
              <span class="item-time">Domanda #${q.id}</span>
            </div>
            <p class="item-question">${escapeHtml(q.question)}</p>
            <div class="answer-compare">
              ${
                topWrongChoice
                  ? `<div class="answer-line answer-line--wrong"><strong>Errore più frequente${topWrongCount > 1 ? ` (${topWrongCount}×)` : ""}:</strong> ${escapeHtml(topWrongChoice)}</div>`
                  : ""
              }
              <div class="answer-line answer-line--correct"><strong>Risposta corretta:</strong> ${escapeHtml(expected)}</div>
            </div>
            <p class="item-explanation">${escapeHtml(q.explanation)}</p>
          </article>
        `;
      })
      .join("");
  }

  function renderHistory() {
    const items = persisted.mistakeHistory;
    if (items.length === 0) {
      elHistoryList.innerHTML = `
        <div class="card empty-state">
          <h3>Storico errori vuoto</h3>
          <p>Ogni risposta sbagliata verrà salvata automaticamente nel tuo browser con data, risposta data e spiegazione.</p>
        </div>
      `;
      return;
    }

    elHistoryList.innerHTML = items
      .map((entry) => {
        const q = QUESTION_BY_ID.get(entry.id);
        const questionText = q ? q.question : `Domanda #${entry.id}`;
        const topic = q ? q.topic : "";
        const explanation = q ? q.explanation : "";

        return `
          <article class="card item-card">
            <div class="item-card-top">
              <div>
                ${topic ? `<span class="tag">${escapeHtml(topic)}</span>` : ""}
                <span class="tag tag--neutral">Domanda #${entry.id}</span>
              </div>
              <span class="item-time">${escapeHtml(formatDateTime(entry.timestamp))}</span>
            </div>
            <p class="item-question">${escapeHtml(questionText)}</p>
            <div class="answer-compare">
              <div class="answer-line answer-line--wrong"><strong>Avevi risposto:</strong> ${escapeHtml(entry.chosen)}</div>
              <div class="answer-line answer-line--correct"><strong>Corretta:</strong> ${escapeHtml(entry.expected)}</div>
            </div>
            ${explanation ? `<p class="item-explanation">${escapeHtml(explanation)}</p>` : ""}
          </article>
        `;
      })
      .join("");
  }

  // --- Tabs ---
  function switchTab(tabName) {
    activeTab = tabName;
    tabButtons.forEach((btn) => {
      const isTarget = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });

    Object.entries(tabPanels).forEach(([name, panel]) => {
      panel.hidden = name !== tabName;
    });

    if (tabName === "most-wrong") renderMostWrong();
    if (tabName === "history") {
      elResetConfirmBar.hidden = true;
      renderHistory();
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  // --- Controls ---
  subjectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-subject");
      if (target && target !== activeSubjectId) {
        switchSubject(target);
      }
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!btn.disabled) startSession(btn.getAttribute("data-mode"));
    });
  });

  elBtnReshuffle.addEventListener("click", () => startSession(quizMode));

  elBtnPracticeMistakes.addEventListener("click", () => {
    switchTab("quiz");
    startSession("mistakes");
  });

  elBtnResetHistory.addEventListener("click", () => {
    elResetConfirmBar.hidden = false;
  });

  elBtnCancelReset.addEventListener("click", () => {
    elResetConfirmBar.hidden = true;
  });

  elBtnConfirmReset.addEventListener("click", () => {
    persisted = defaultPersistedState();
    saveState();
    elResetConfirmBar.hidden = true;
    updateGlobalStats();
    renderHistory();
    renderMostWrong();
    if (quizMode === "mistakes") {
      startSession("all");
    } else {
      renderQuiz();
    }
  });

  // --- Keyboard shortcuts ---
  document.addEventListener("keydown", (e) => {
    if (activeTab !== "quiz") return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      return;
    }

    if (currentIndex >= deck.length) return;
    const current = deck[currentIndex];

    if (!answeredCurrent && current.question.type === "mcq") {
      const num = Number(e.key);
      if (num >= 1 && num <= current.shuffledOptions.length) {
        e.preventDefault();
        handleMcqAnswer(num - 1);
      }
    } else if (!answeredCurrent && current.question.type === "multi") {
      const num = Number(e.key);
      if (num >= 1 && num <= current.shuffledOptions.length) {
        e.preventDefault();
        toggleMultiOption(num - 1);
      } else if (e.key === "Enter" && multiSelected.size > 0) {
        e.preventDefault();
        handleMultiConfirm();
      }
    } else if (answeredCurrent && (e.key === "Enter" || e.key === "ArrowRight")) {
      e.preventDefault();
      goToNextQuestion();
    }
  });

  // --- Init ---
  initSubjectCounts();
  switchSubject(activeSubjectId);
})();
