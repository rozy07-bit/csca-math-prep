
import { ALL_MODULES, MODULE_1 } from "./data/module1.js";

const STORAGE_KEY = "csca_math_prep_progress_v1";

const state = {
  view: "home",
  activeModuleId: MODULE_1.id,
  activeLessonId: MODULE_1.lessons[0].id,
  activeTab: "theory",
  practiceAnswers: {},
  miniAnswers: {},
  finalAnswers: {},
  finalSubmitted: false,
  progress: loadProgress()
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    lessons: {},
    finalExam: null
  };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (_) {}
}

function getLessonCompletionRatio(lesson) {
  const saved = state.progress.lessons[lesson.id] || {};
  let score = 0;
  if (saved.theorySeen) score += 0.25;
  if (saved.examplesSeen) score += 0.25;
  if (saved.practiceDone) score += 0.25;
  if (saved.miniScore !== undefined) score += 0.25;
  return score;
}

function getModuleProgressPercent(mod) {
  if (!mod.available || !mod.lessons.length) return 0;
  const lessonParts = mod.lessons.reduce((acc, l) => acc + getLessonCompletionRatio(l), 0);
  const totalUnits = mod.lessons.length + 1;
  const finalPart = state.progress.finalExam ? state.progress.finalExam.percent / 100 : 0;
  return Math.round(((lessonParts + finalPart) / totalUnits) * 100);
}

function getOverallProgressPercent() {
  const m1 = getModuleProgressPercent(MODULE_1);
  return m1;
}

function setView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("active", el.id === `view-${viewName}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function renderHome() {
  const pct = getOverallProgressPercent();
  document.getElementById("overall-progress-label").textContent =
    `Прогресс по открытому модулю 1: ${pct}%`;
  document.getElementById("overall-progress-percent").textContent = `${pct}%`;
  document.getElementById("overall-progress-fill").style.width = `${pct}%`;

  const breakdownEl = document.getElementById("progress-breakdown");
  breakdownEl.innerHTML = ALL_MODULES.map((m) => {
    const mp = getModuleProgressPercent(m);
    return `
      <div class="progress-item">
        <strong>Module ${m.number}: ${m.title}</strong>
        <div>${m.available ? `Прогресс: ${mp}%` : "В разработке"}</div>
      </div>
    `;
  }).join("");

  const gridEl = document.getElementById("modules-grid");
  gridEl.innerHTML = ALL_MODULES.map((m) => {
    const mp = getModuleProgressPercent(m);
    return `
      <div class="module-card">
        <div>
          <div class="module-tag">Module 0${m.number} · ${m.subtitleRu}</div>
          <h3>${m.title}</h3>
          <p class="muted">${m.summaryRu}</p>
        </div>
        <div>
          <p class="muted" style="margin-bottom: 10px;">
            ${m.available ? `Прогресс модуля: ${mp}%` : "Следующий модуль в очереди"}
          </p>
          <button type="button" class="btn ${m.available ? "btn-primary" : "btn-secondary"}" data-open-module="${m.id}">
            ${m.available ? "Открыть модуль" : "Посмотреть план"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  gridEl.querySelectorAll("[data-open-module]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeModuleId = btn.dataset.openModule;
      setView("module");
    });
  });
}

function renderModule() {
  const mod = ALL_MODULES.find((m) => m.id === state.activeModuleId) || MODULE_1;
  const mp = getModuleProgressPercent(mod);

  document.getElementById("module-header").innerHTML = `
    <div class="module-tag">Module 0${mod.number} · ${mod.subtitleRu}</div>
    <h1 style="margin: 6px 0;">${mod.title}</h1>
    <p class="muted">${mod.summaryRu}</p>
    <p style="margin-top: 10px;"><strong>Прогресс модуля: ${mp}%</strong></p>
  `;

  const lessonsEl = document.getElementById("lessons-list");
  const finalEntryEl = document.getElementById("final-exam-entry");

  if (!mod.available) {
    lessonsEl.innerHTML = `
      <div class="card">
        <p class="muted">Этот модуль будет добавлен по той же структуре: 4–5 уроков, теория на русском с формулами и обозначениями, примеры, практика, мини-тесты и итоговый тест.</p>
      </div>
    `;
    finalEntryEl.innerHTML = "";
    return;
  }

  lessonsEl.innerHTML = mod.lessons
    .map((l) => {
      const ratio = Math.round(getLessonCompletionRatio(l) * 100);
      return `
        <div class="lesson-row">
          <div>
            <strong>${l.title}</strong>
            <div class="muted">${l.titleRu} · Практика: ${l.practice.length} вопр. · Мини-тест: ${l.miniTest.length} вопр.</div>
          </div>
          <div style="display: flex; align-items: center; gap: 12px;">
            <span class="muted">${ratio}%</span>
            <button type="button" class="btn btn-primary" data-open-lesson="${l.id}">Открыть урок</button>
          </div>
        </div>
      `;
    })
    .join("");

  lessonsEl.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeLessonId = btn.dataset.openLesson;
      state.activeTab = "theory";
      const lessonObj = mod.lessons.find((x) => x.id === state.activeLessonId);
      if (lessonObj) {
        state.progress.lessons[lessonObj.id] = {
          ...(state.progress.lessons[lessonObj.id] || {}),
          theorySeen: true
        };
        saveProgress();
      }
      setView("lesson");
    });
  });

  const prevFinal = state.progress.finalExam;
  finalEntryEl.innerHTML = `
    <h2>Итоговый тест модуля (20 вопросов)</h2>
    <p class="muted">Проверяет все темы модуля 1. После отправки вы увидите результат в процентах, разбор ошибок и сможете пройти тест повторно.</p>
    ${
      prevFinal
        ? `<p style="margin-top: 10px;"><strong>Последний результат: ${prevFinal.percent}% (${prevFinal.correct}/${prevFinal.total})</strong></p>`
        : ""
    }
    <div style="margin-top: 12px;">
      <button type="button" class="btn btn-primary" id="btn-start-final">Начать итоговый тест модуля</button>
    </div>
  `;

  document.getElementById("btn-start-final").addEventListener("click", () => {
    state.finalAnswers = {};
    state.finalSubmitted = false;
    setView("final");
  });
}

function renderQuestionList(questions, answersMap, onSelectFn, showImmediateExplanation) {
  return questions
    .map((q, idx) => {
      const chosen = answersMap[q.id];
      const hasAnswered = chosen !== undefined;
      const isRight = chosen === q.correctIndex;

      return `
        <div class="question-card">
          <div><strong>${idx + 1}.</strong> ${q.prompt}</div>
          <div class="options-grid">
            ${q.options
              .map((opt, oIdx) => {
                const isSelected = chosen === oIdx;
                return `
                  <button type="button" class="option-btn ${isSelected ? "selected" : ""}" data-qid="${q.id}" data-oidx="${oIdx}">
                    ${String.fromCharCode(65 + oIdx)}. ${opt}
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            showImmediateExplanation && hasAnswered
              ? `<div class="feedback ${isRight ? "ok" : "err"}">
                   <strong>${isRight ? "Верно." : "Неверно."}</strong> ${q.explanation}
                 </div>`
              : ""
          }
        </div>
      `;
    })
    .join("");
}

function renderLesson() {
  const lesson = MODULE_1.lessons.find((l) => l.id === state.activeLessonId) || MODULE_1.lessons[0];
  const container = document.getElementById("lesson-container");

  let bodyHtml = "";

  if (state.activeTab === "theory") {
    state.progress.lessons[lesson.id] = {
      ...(state.progress.lessons[lesson.id] || {}),
      theorySeen: true
    };
    saveProgress();

    bodyHtml = lesson.theorySections
      .map(
        (sec) => `
        <div class="theory-sub">
          <h3>${sec.heading}</h3>
          <p>${sec.text}</p>
          <div class="formula-box">${sec.formula}</div>
        </div>
      `
      )
      .join("");
  }

  if (state.activeTab === "examples") {
    state.progress.lessons[lesson.id] = {
      ...(state.progress.lessons[lesson.id] || {}),
      examplesSeen: true
    };
    saveProgress();

    bodyHtml = lesson.examples
      .map(
        (ex) => `
        <div class="example-card">
          <h3>${ex.title}</h3>
          <p><strong>Условие:</strong> ${ex.condition}</p>
          <p><strong>Решение:</strong> ${ex.solution}</p>
        </div>
      `
      )
      .join("");
  }

  if (state.activeTab === "practice") {
    const answeredCount = lesson.practice.filter((q) => state.practiceAnswers[q.id] !== undefined).length;
    if (answeredCount === lesson.practice.length) {
      state.progress.lessons[lesson.id] = {
        ...(state.progress.lessons[lesson.id] || {}),
        practiceDone: true
      };
      saveProgress();
    }

    bodyHtml = `
      <p class="muted" style="margin-bottom: 12px;">
        Практических заданий в уроке: ${lesson.practice.length}. Выполнено: ${answeredCount} из ${lesson.practice.length}. При выборе ответа сразу появляется проверка и объяснение.
      </p>
      ${renderQuestionList(
        lesson.practice,
        state.practiceAnswers,
        (qid, oidx) => {
          state.practiceAnswers[qid] = oidx;
        },
        true
      )}
    `;
  }

  if (state.activeTab === "minitest") {
    const answeredMini = lesson.miniTest.filter((q) => state.miniAnswers[q.id] !== undefined).length;
    const correctMini = lesson.miniTest.filter((q) => state.miniAnswers[q.id] === q.correctIndex).length;

    if (answeredMini === lesson.miniTest.length) {
      state.progress.lessons[lesson.id] = {
        ...(state.progress.lessons[lesson.id] || {}),
        miniScore: correctMini
      };
      saveProgress();
    }

    bodyHtml = `
      <div class="card" style="background: var(--surface-soft); margin-bottom: 14px;">
        <strong>Мини-тест урока (5 вопросов)</strong>
        <div class="muted">Отвечено: ${answeredMini} / 5 · Верных ответов: ${correctMini} / 5</div>
      </div>
      ${renderQuestionList(
        lesson.miniTest,
        state.miniAnswers,
        (qid, oidx) => {
          state.miniAnswers[qid] = oidx;
        },
        true
      )}
    `;
  }

  container.innerHTML = `
    <div class="card">
      <div class="module-tag">Module 01 · ${lesson.title}</div>
      <h1 style="margin: 6px 0;">${lesson.titleRu}</h1>
      <div class="tabs">
        <button type="button" class="tab-btn ${state.activeTab === "theory" ? "active" : ""}" data-tab="theory">Теория и формулы</button>
        <button type="button" class="tab-btn ${state.activeTab === "examples" ? "active" : ""}" data-tab="examples">Разобранные примеры (${lesson.examples.length})</button>
        <button type="button" class="tab-btn ${state.activeTab === "practice" ? "active" : ""}" data-tab="practice">Практика (${lesson.practice.length})</button>
        <button type="button" class="tab-btn ${state.activeTab === "minitest" ? "active" : ""}" data-tab="minitest">Мини-тест (5)</button>
      </div>
      <div>${bodyHtml}</div>
    </div>
  `;

  container.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      renderLesson();
    });
  });

  container.querySelectorAll("[data-qid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const oidx = Number(btn.dataset.oidx);
      if (state.activeTab === "practice") {
        state.practiceAnswers[qid] = oidx;
      } else if (state.activeTab === "minitest") {
        state.miniAnswers[qid] = oidx;
      }
      renderLesson();
    });
  });
}

function renderFinalExam() {
  const questions = MODULE_1.finalExam;
  const container = document.getElementById("final-exam-container");

  let resultSummaryHtml = "";
  if (state.finalSubmitted) {
    let correct = 0;
    const errors = [];

    questions.forEach((q, idx) => {
      const userAns = state.finalAnswers[q.id];
      if (userAns === q.correctIndex) {
        correct += 1;
      } else {
        errors.push({
          num: idx + 1,
          prompt: q.prompt,
          userText: userAns !== undefined ? q.options[userAns] : "Ответ не выбран",
          rightText: q.options[q.correctIndex],
          explanation: q.explanation
        });
      }
    });

    const percent = Math.round((correct / questions.length) * 100);
    state.progress.finalExam = { percent, correct, total: questions.length };
    saveProgress();

    resultSummaryHtml = `
      <div class="card" style="margin-top: 16px;">
        <h2>Результат итогового теста: ${percent}%</h2>
        <p>Правильных ответов: <strong>${correct} из ${questions.length}</strong>.</p>
        <div style="margin: 12px 0;">
          <button type="button" class="btn btn-secondary" id="btn-retry-final">Повторная попытка</button>
        </div>
        <h3>Разбор ошибок (${errors.length})</h3>
        ${
          errors.length === 0
            ? `<div class="feedback ok">Отличный результат! Ошибок в итоговом тесте нет.</div>`
            : errors
                .map(
                  (err) => `
                  <div class="feedback err" style="margin-bottom: 10px;">
                    <div><strong>Вопрос ${err.num}:</strong> ${err.prompt}</div>
                    <div>Ваш ответ: ${err.userText} · Правильный ответ: <strong>${err.rightText}</strong></div>
                    <div style="margin-top: 4px;">${err.explanation}</div>
                  </div>
                `
                )
                .join("")
        }
      </div>
    `;
  }

  container.innerHTML = `
    <div class="card">
      <div class="module-tag">Module 01 · Итоговая проверка</div>
      <h1 style="margin: 6px 0;">Итоговый тест модуля 1 (20 вопросов)</h1>
      <p class="muted">Выберите ответ на каждый вопрос и нажмите «Проверить итоговый тест».</p>
      <div style="margin-top: 16px;">
        ${renderQuestionList(questions, state.finalAnswers, null, false)}
      </div>
      <div style="margin-top: 14px; display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" id="btn-submit-final">Проверить итоговый тест</button>
      </div>
      ${resultSummaryHtml}
    </div>
  `;

  container.querySelectorAll("[data-qid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.finalAnswers[btn.dataset.qid] = Number(btn.dataset.oidx);
      renderFinalExam();
    });
  });

  document.getElementById("btn-submit-final").addEventListener("click", () => {
    state.finalSubmitted = true;
    renderFinalExam();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  });

  const retryBtn = document.getElementById("btn-retry-final");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      state.finalAnswers = {};
      state.finalSubmitted = false;
      renderFinalExam();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function render() {
  if (state.view === "home") renderHome();
  if (state.view === "module") renderModule();
  if (state.view === "lesson") renderLesson();
  if (state.view === "final") renderFinalExam();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("nav-home").addEventListener("click", () => setView("home"));
  document.getElementById("nav-modules").addEventListener("click", () => {
    setView("home");
    document.getElementById("modules-grid").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("nav-about").addEventListener("click", () => setView("about"));
  document.getElementById("btn-start-learning").addEventListener("click", () => {
    state.activeModuleId = MODULE_1.id;
    setView("module");
  });
  document.getElementById("btn-go-about").addEventListener("click", () => setView("about"));
  document.getElementById("btn-more-about").addEventListener("click", () => setView("about"));

  document.querySelectorAll('[data-back="home"]').forEach((btn) => {
    btn.addEventListener("click", () => setView("home"));
  });
  document.getElementById("btn-back-to-module").addEventListener("click", () => setView("module"));
  document.getElementById("btn-back-to-module-from-final").addEventListener("click", () => setView("module"));

  render();
});
