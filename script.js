/* script.js */
(function () {
  "use strict";

  const data = window.QUANTITIES || [];

  /* ==========================================================
     УТИЛИТЫ
     ========================================================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(num) {
    if (!isFinite(num)) return "—";
    if (num === 0) return "0";
    const abs = Math.abs(num);
    if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) {
      return num.toExponential(4).replace(".", ",");
    }
    let str = Number(num.toFixed(6)).toString();
    let [integer, decimal] = str.split(".");
    integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
    return decimal ? `${integer},${decimal}` : integer;
  }

  /* ==========================================================
     ГЕНЕРАТОР ЕДИНИЦ С ПРИСТАВКАМИ
     ========================================================== */
  const PREFIXES = [
    { p: "Г", name: "гига", factor: 1e9 },
    { p: "М", name: "мега", factor: 1e6 },
    { p: "к", name: "кило", factor: 1e3 },
    { p: "г", name: "гекто", factor: 1e2 },
    { p: "да", name: "дека", factor: 1e1 },
    { p: "д", name: "деци", factor: 1e-1 },
    { p: "с", name: "санти", factor: 1e-2 },
    { p: "м", name: "милли", factor: 1e-3 },
    { p: "мк", name: "микро", factor: 1e-6 }
  ];

  function getUnitsForQuantity(q) {
    let result = [];
    
    result.push({ code: q.baseUnit, name: q.name + " (базовая)", factor: 1 });

    if (q.prefixable && q.baseUnit) {
      PREFIXES.forEach(pref => {
        result.push({
          code: pref.p + q.baseUnit,
          name: pref.name + q.baseUnit,
          factor: pref.factor
        });
      });
    }

    if (q.units && q.units.length > 0) {
      q.units.forEach(u => {
        if (!result.find(r => r.code === u.code)) {
            result.push(u);
        }
      });
    }

    return result.sort((a, b) => b.factor - a.factor);
  }

  /* ==========================================================
     РОУТИНГ ПО ВКЛАДКАМ
     ========================================================== */
  const VALID_TABS = ["reference", "converter", "quiz", "table"];

  function switchTab(tabId) {
    if (!VALID_TABS.includes(tabId)) tabId = "reference";

    $$(".tab-btn[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });

    $$(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + tabId);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#" + tabId);
  }

  function initRouting() {
    $$(".tab-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    const brand = $(".brand");
    if (brand) {
      brand.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab("reference");
      });
    }

    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (VALID_TABS.includes(hash)) switchTab(hash);
    });

    const hash = window.location.hash.replace("#", "");
    switchTab(VALID_TABS.includes(hash) ? hash : "reference");
  }

  /* ==========================================================
     СПРАВОЧНИК
     ========================================================== */
  function initReference() {
    const groupsScreen = $("#ref-groups");
    const listContainer = $("#ref-list-container");
    const backBtn = $("#ref-back-btn");
    const cardsEl = $("#cards-ref");
    const searchEl = $("#search-ref");

    if (!groupsScreen || !listContainer || !cardsEl || !searchEl) return;

    let currentGroup = null;

    function showGroups() {
      currentGroup = null;
      groupsScreen.classList.remove("hidden");
      listContainer.classList.add("hidden");
      searchEl.value = "";
      $("#ref-title").scrollIntoView({ behavior: "smooth" });
    }

    function showList(groupName) {
      currentGroup = groupName;
      groupsScreen.classList.add("hidden");
      listContainer.classList.remove("hidden");
      searchEl.value = "";
      render();
      listContainer.scrollIntoView({ behavior: "smooth" });
    }

    function render() {
      if (!currentGroup) return;

      const q = searchEl.value.trim().toLowerCase();
      
      const list = data.filter((item) => {
        if (item.group !== currentGroup) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.symbol.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      });

      if (list.length === 0) {
        cardsEl.innerHTML = `<p style="color:var(--muted)">Ничего не найдено.</p>`;
        return;
      }

      cardsEl.innerHTML = list.map(item => {
        const units = getUnitsForQuantity(item);
        const unitsHtml = units.slice(0, 8).map(u => 
            `<span style="display:inline-block; margin:2px 4px 2px 0; padding:2px 6px; background:#0b1220; border:1px solid #334155; border-radius:4px; font-size:0.8rem;">${escapeHTML(u.code)}</span>`
        ).join("");
        const moreCount = units.length > 8 ? `<span style="font-size:0.8rem; color:var(--muted)">и ещё ${units.length - 8}...</span>` : "";

        return `
        <article class="card" data-id="${item.id}">
            <div style="font-size:0.8rem; color:var(--accent)">${escapeHTML(item.group)}</div>
            <h3>${escapeHTML(item.name)} <span class="sym">${escapeHTML(item.symbol)}</span></h3>
            <div class="si" style="margin-bottom: 8px;">СИ: ${escapeHTML(item.baseUnit)}</div>
            <div class="formula" style="margin-bottom: 12px;">${escapeHTML(item.formula)}</div>
            
            <div style="margin-bottom: 16px;">
                <div style="font-size:0.85rem; color:var(--muted); margin-bottom: 4px;">Доступные единицы:</div>
                <div>${unitsHtml} ${moreCount}</div>
            </div>

            <button type="button" data-action="open" data-id="${item.id}" style="margin-top:auto;">Перейти в конвертер</button>
        </article>
        `;
      }).join("");
    }

    groupsScreen.addEventListener("click", (e) => {
      const btn = e.target.closest(".ref-group-btn");
      if (btn) showList(btn.dataset.group);
    });

    backBtn.addEventListener("click", showGroups);
    searchEl.addEventListener("input", render);

    cardsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action='open']");
      if (!btn) return;
      const id = btn.dataset.id;
      document.dispatchEvent(new CustomEvent("open-in-converter", { detail: { id } }));
      switchTab("converter");
    });

    showGroups();
  }

  /* ==========================================================
     ТАБЛИЦА
     ========================================================== */
  function initTable() {
    const tableBody = $("#table-body");
    const searchEl = $("#search-table");
    if (!tableBody || !searchEl) return;

    function render() {
      const q = searchEl.value.trim().toLowerCase();
      const list = data.filter((item) => {
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.baseUnit.toLowerCase().includes(q) ||
          item.symbol.toLowerCase().includes(q)
        );
      });

      if (list.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--muted)">Ничего не найдено</td></tr>`;
        return;
      }

      tableBody.innerHTML = list.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${escapeHTML(item.symbol)}</td>
            <td>${escapeHTML(item.baseUnit)}</td>
            <td>${escapeHTML(item.formula)}</td>
        </tr>
      `).join("");
    }

    searchEl.addEventListener("input", render);
    render();
  }

  /* ==========================================================
     КОНВЕРТЕР
     ========================================================== */
  const conv = {
    value: null, from: null, to: null, result: null,
    title: null, formula: null, quantitySelect: null,
    swapBtn: null, clearBtn: null,
    currentItem: null, currentUnits: []
  };

  function initConverter() {
    conv.value = $("#conv-value");
    conv.from = $("#conv-from");
    conv.to = $("#conv-to");
    conv.result = $("#conv-result");
    conv.title = $("#conv-current");
    conv.formula = $("#conv-formula");
    conv.quantitySelect = $("#quantity-select");
    conv.swapBtn = $("#swap");
    conv.clearBtn = $("#clear");

    if (!conv.value || !conv.from || !conv.to || !conv.quantitySelect) return;

    const groups = {};
    data.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });

    let html = "";
    for (const group in groups) {
      html += `<optgroup label="${escapeHTML(group)}">`;
      groups[group].forEach((item) => {
        html += `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`;
      });
      html += `</optgroup>`;
    }
    conv.quantitySelect.innerHTML = html;

    conv.quantitySelect.addEventListener("change", (e) => setConverterQuantity(e.target.value));
    conv.value.addEventListener("input", convert);
    conv.from.addEventListener("change", convert);
    conv.to.addEventListener("change", convert);
    
    conv.swapBtn.addEventListener("click", () => {
      const a = conv.from.value;
      conv.from.value = conv.to.value;
      conv.to.value = a;
      convert();
    });
    
    conv.clearBtn.addEventListener("click", () => {
      conv.value.value = "";
      conv.result.innerHTML = "—";
      conv.value.focus();
    });

    document.addEventListener("open-in-converter", (e) => {
      const id = e.detail && e.detail.id;
      if (id) setConverterQuantity(id);
    });

    if (data.length > 0) setConverterQuantity(data[0].id);

    /* ==========================================================
       РУЧНОЙ ПЕРЕВОД
       ========================================================== */
    const manualQuantitySelect = $("#manual-quantity-select");
    const manualValue = $("#manual-value");
    const manualFrom = $("#manual-from");
    const manualTo = $("#manual-to");
    const manualAnswer = $("#manual-answer");
    const manualResult = $("#manual-result");
    const manualHintBtn = $("#manual-hint");
    const manualHintText = $("#manual-hint-text");
    const manualCheckBtn = $("#manual-check");
    const manualClear = $("#manual-clear");

    if (manualQuantitySelect && manualValue && manualFrom && manualTo && manualAnswer && manualResult) {
      manualQuantitySelect.innerHTML = conv.quantitySelect.innerHTML;

      let manualCurrentItem = null;
      let manualCurrentUnits = [];

      function resetManualState() {
        manualAnswer.classList.remove("is-correct", "is-wrong");
        manualResult.innerHTML = "—";
      }

      function setManualQuantity(id) {
        const item = data.find((x) => x.id === id);
        if (!item) return;
        manualCurrentItem = item;
        manualCurrentUnits = getUnitsForQuantity(item);

        const options = manualCurrentUnits.map((u, index) =>
          `<option value="${index}">${u.name} (${u.code})</option>`
        ).join("");

        manualFrom.innerHTML = options;
        manualTo.innerHTML = options;

        let baseIdx = manualCurrentUnits.findIndex(u => u.code === item.baseUnit);
        if (baseIdx === -1) baseIdx = 0;

        manualFrom.value = baseIdx;
        manualTo.value = manualCurrentUnits.length > 1 ? (baseIdx === 0 ? 1 : 0) : baseIdx;

        resetManualState();
      }

      function computeManualResult() {
        if (!manualCurrentItem || manualCurrentUnits.length === 0) return null;

        const raw = parseFloat(String(manualValue.value).replace(",", "."));
        if (!isFinite(raw)) return null;

        const fromIdx = parseInt(manualFrom.value, 10);
        const toIdx = parseInt(manualTo.value, 10);
        const fromU = manualCurrentUnits[fromIdx];
        const toU = manualCurrentUnits[toIdx];
        if (!fromU || !toU) return null;

        let out;
        if (manualCurrentItem.special === "temperature") {
          out = convertTemperature(raw, fromU.code, toU.code);
        } else {
          if (toU.factor === 0) return null;
          out = (raw * fromU.factor) / toU.factor;
        }

        return { raw, fromU, toU, out, item: manualCurrentItem };
      }

      // Формула, помогающая выполнить перевод (не из таблицы СИ)
      function buildManualFormula(fromU, toU, item) {
        if (item.special === "temperature") {
          return `Перевод температуры: ${fromU.code} → °C → ${toU.code}`;
        }
        return `${fromU.code} → ${item.baseUnit} → ${toU.code}: ` +
               `умножить на ${formatNumber(fromU.factor)} и разделить на ${formatNumber(toU.factor)}`;
      }

      function countDecimals(str) {
        const s = String(str).replace(",", ".").trim();
        const dot = s.indexOf(".");
        if (dot === -1) return 0;
        return s.length - dot - 1;
      }

      function roundTo(value, decimals) {
        const p = Math.pow(10, decimals);
        return Math.round((value + Number.EPSILON) * p) / p;
      }

      function checkManualAnswer() {
        resetManualState();

        const res = computeManualResult();
        if (!res) {
          manualResult.innerHTML = `<span style="color:var(--danger)">Проверьте значение и единицы.</span>`;
          return;
        }

        const answerStr = String(manualAnswer.value).trim();
        const userRaw = parseFloat(answerStr.replace(",", "."));
        if (!isFinite(userRaw)) {
          manualResult.innerHTML = `<span style="color:var(--danger)">Введите ваш ответ числом.</span>`;
          return;
        }

        const decimals = countDecimals(answerStr);
        const expected = roundTo(res.out, decimals);
        const given = roundTo(userRaw, decimals);

        if (given === expected) {
          manualAnswer.classList.add("is-correct");
          manualResult.innerHTML = `<span class="manual-feedback correct">Правильно</span>`;
        } else {
          manualAnswer.classList.add("is-wrong");
          manualResult.innerHTML = `<span class="manual-feedback wrong">Неправильно</span>`;
        }
      }

      manualQuantitySelect.addEventListener("change", (e) => setManualQuantity(e.target.value));
      manualValue.addEventListener("input", resetManualState);
      manualFrom.addEventListener("change", resetManualState);
      manualTo.addEventListener("change", resetManualState);
      manualAnswer.addEventListener("input", resetManualState);

      if (manualCheckBtn) {
        manualCheckBtn.addEventListener("click", checkManualAnswer);
      }

      if (manualHintBtn && manualHintText) {
        manualHintBtn.addEventListener("click", () => {
          manualHintText.classList.remove("hidden");
          const res = computeManualResult();
          if (!res) {
            manualHintText.textContent = "Выберите величину, значение и две единицы одной величины. Затем введите ответ и нажмите «Проверить».";
            return;
          }
          const { fromU, toU, item } = res;
          manualHintText.textContent = buildManualFormula(fromU, toU, item);
        });
      }

      if (manualClear) {
        manualClear.addEventListener("click", () => {
          manualValue.value = "";
          manualAnswer.value = "";
          resetManualState();
          if (manualHintText) manualHintText.classList.add("hidden");
          manualValue.focus();
        });
      }

      if (data.length > 0) setManualQuantity(data[0].id);
    }
  }

  function setConverterQuantity(id) {
    const item = data.find((x) => x.id === id);
    if (!item) return;

    conv.currentItem = item;
    conv.currentUnits = getUnitsForQuantity(item);

    conv.title.textContent = `${item.name} (${item.symbol})`;
    conv.formula.textContent = `Формула: ${item.formula}`;

    const options = conv.currentUnits.map((u, index) => 
        `<option value="${index}">${u.name} (${u.code})</option>`
    ).join("");

    conv.from.innerHTML = options;
    conv.to.innerHTML = options;

    let baseIdx = conv.currentUnits.findIndex(u => u.code === item.baseUnit);
    if (baseIdx === -1) baseIdx = 0;
    
    conv.from.value = baseIdx;
    conv.to.value = conv.currentUnits.length > 1 ? (baseIdx === 0 ? 1 : 0) : baseIdx;

    if (conv.quantitySelect) conv.quantitySelect.value = id;
    convert();
  }

  function convertTemperature(value, fromCode, toCode) {
    let c;
    if (fromCode === "°C" || fromCode === "C") c = value;
    else if (fromCode === "К" || fromCode === "K") c = value - 273.15;
    else if (fromCode === "°F" || fromCode === "F") c = (value - 32) * (5 / 9);
    else c = value;

    if (toCode === "°C" || toCode === "C") return c;
    if (toCode === "К" || toCode === "K") return c + 273.15;
    if (toCode === "°F" || toCode === "F") return c * 9 / 5 + 32;
    return c;
  }

  function convert() {
    if (!conv.currentItem || conv.currentUnits.length === 0) return;
    
    const value = parseFloat(conv.value.value.replace(",", "."));
    if (!isFinite(value)) {
      conv.result.innerHTML = `<span style="color:var(--danger)">Введите корректное число.</span>`;
      return;
    }

    const fromIdx = parseInt(conv.from.value, 10);
    const toIdx = parseInt(conv.to.value, 10);
    const fromU = conv.currentUnits[fromIdx];
    const toU = conv.currentUnits[toIdx];

    if (!fromU || !toU) return;

    let out;
    if (conv.currentItem.special === "temperature") {
      out = convertTemperature(value, fromU.code, toU.code);
    } else {
      const baseValue = value * fromU.factor;
      if (toU.factor === 0) {
          conv.result.innerHTML = `<span style="color:var(--danger)">Ошибка: деление на ноль.</span>`;
          return;
      }
      out = baseValue / toU.factor;
    }

    conv.result.innerHTML = `<strong>${formatNumber(value)}</strong> ${escapeHTML(fromU.code)} = <strong>${formatNumber(out)}</strong> ${escapeHTML(toU.code)}`;
  }

  /* ==========================================================
     КВИЗ
     ========================================================== */
  function initQuiz() {
    const quizQ = $("#quiz-q");
    const quizOptions = $("#quiz-options");
    const quizScoreEl = $("#quiz-score");
    const quizNext = $("#quiz-next");
    const quizCheck = $("#quiz-check");
    const quizProgress = $("#quiz-progress");
    const quizFinish = $("#quiz-finish");
    const quizFinalScore = $("#quiz-final-score");
    const quizRestart = $("#quiz-restart");

    if (!quizQ || !quizOptions || !window.QUIZ_QUESTIONS) {
      if (quizQ) quizQ.textContent = "Ошибка: файл data/quiz.js не подключен.";
      return;
    }

    const fullBase = window.QUIZ_QUESTIONS;
    const QUESTIONS_PER_QUIZ = 10;

    let activeQuestions = [];
    let currentIdx = 0;
    let score = 0;
    let selectedOption = null;
    let answered = false;

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function prepareQuiz() {
      const shuffledBase = shuffle(fullBase);
      const picked = shuffledBase.slice(0, QUESTIONS_PER_QUIZ);

      activeQuestions = picked.map(q => ({
        q: q.q,
        correct: q.correct,
        options: shuffle(q.a)
      }));

      currentIdx = 0;
      score = 0;
      selectedOption = null;
      answered = false;

      quizFinish.style.display = "none";
      quizQ.style.display = "block";
      quizOptions.style.display = "grid";
      quizProgress.style.display = "block";
      quizScoreEl.style.display = "block";
    }

    function renderQuestion() {
      answered = false;
      selectedOption = null;

      const q = activeQuestions[currentIdx];
      quizQ.textContent = q.q;

      quizProgress.textContent = `Вопрос ${currentIdx + 1} из ${activeQuestions.length}`;
      quizScoreEl.textContent = `Правильно: ${score}`;

      quizCheck.style.display = "inline-flex";
      quizCheck.disabled = true;
      quizCheck.style.opacity = "0.5";
      quizCheck.style.cursor = "not-allowed";
      quizNext.style.display = "none";

      quizOptions.innerHTML = q.options.map((opt, i) => `
        <button type="button" data-index="${i}" data-value="${escapeHTML(opt)}">${escapeHTML(opt)}</button>
      `).join("");
    }

    quizOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-index]");
      if (!btn || answered) return;

      $$("button[data-index]", quizOptions).forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = btn.dataset.value;

      quizCheck.disabled = false;
      quizCheck.style.opacity = "1";
      quizCheck.style.cursor = "pointer";
    });

    quizCheck.addEventListener("click", () => {
      if (answered || !selectedOption) return;
      answered = true;

      const q = activeQuestions[currentIdx];
      const correctAnswer = q.correct;

      $$("button[data-index]", quizOptions).forEach(btn => {
        btn.disabled = true;
        const val = btn.dataset.value;
        if (val === correctAnswer) {
          btn.classList.add("correct");
        } else if (val === selectedOption) {
          btn.classList.add("wrong");
        }
        btn.classList.remove("selected");
      });

      if (selectedOption === correctAnswer) score++;

      quizScoreEl.textContent = `Правильно: ${score}`;
      quizCheck.style.display = "none";
      quizNext.style.display = "inline-flex";
    });

    quizNext.addEventListener("click", () => {
      currentIdx++;
      if (currentIdx >= activeQuestions.length) {
        quizQ.style.display = "none";
        quizOptions.style.display = "none";
        quizProgress.style.display = "none";
        quizScoreEl.style.display = "none";
        quizNext.style.display = "none";
        quizCheck.style.display = "none";
        quizFinish.style.display = "block";

        quizFinalScore.textContent = `Правильных ответов: ${score} из ${activeQuestions.length}`;
      } else {
        renderQuestion();
      }
    });

    if (quizRestart) {
      quizRestart.addEventListener("click", () => {
        prepareQuiz();
        renderQuestion();
      });
    }

    prepareQuiz();
    renderQuestion();
  }

  /* ==========================================================
     ИНИЦИАЛИЗАЦИЯ
     ========================================================== */
  function init() {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initRouting();
    initReference();
    initTable();
    initConverter();
    initQuiz();
  }

  document.addEventListener("DOMContentLoaded", init);
})();