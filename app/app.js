import { ALL_MODULES } from "./module1/module1.js";

// ------------------------------
// APPLICATION STATE
// ------------------------------

let currentModule = null;
let currentLesson = null;
let currentQuestionIndex = 0;
let questionLanguage = "en";
let interfaceLanguage = "ru";
let answeredQuestions = new Set();

const moduleList = document.getElementById("module-list");
const lessonContainer = document.getElementById("lesson-container");
const practiceContainer = document.getElementById("practice-container");

const lessonView = document.getElementById("lesson-view");
const practiceView = document.getElementById("practice-view");
const modulesSection = document.getElementById("modules");

// ------------------------------
// INTERFACE TRANSLATIONS
// ------------------------------

const translations = {
  ru: {
    navHome: "Главная",
    navModules: "Модули",
    navAbout: "О проекте",
    heroTitle: "Подготовься к CSCA Mathematics",
    heroText: "Изучай теорию, решай задания и проверяй свои знания шаг за шагом.",
    startButton: "Начать подготовку",
    learningPath: "YOUR LEARNING PATH",
    modulesTitle: "Учебные модули",
    modulesText: "Выбери модуль и начни обучение.",
    aboutLabel: "ABOUT THE PROJECT",
    aboutTitle: "О проекте CSCA Math Prep",
    aboutText: "Проект создан для самостоятельной подготовки к экзамену CSCA Mathematics.",
    backModules: "Назад к модулям",
    backLesson: "Назад к уроку",
    openModule: "Открыть модуль",
    openLesson: "Изучить урок",
    practice: "Практика",
    lesson: "Урок",
    terms: "Математические термины",
    questions: "Вопросы для практики",
    check: "Проверить ответ",
    next: "Следующий вопрос",
    correct: "Правильно! Отличная работа!",
    incorrect: "Пока неверно. Попробуй ещё раз.",
    explanation: "Объяснение",
    completed: "Ты ответил(а) на этот вопрос правильно.",
    noQuestions: "В этом уроке пока нет вопросов.",
    question: "Вопрос",
    of: "из",
    choose: "Выбери правильный ответ:"
  },
  en: {
    navHome: "Home",
    navModules: "Modules",
    navAbout: "About",
    heroTitle: "Prepare for CSCA Mathematics",
    heroText: "Study theory, solve questions and check your knowledge step by step.",
    startButton: "Start learning",
    learningPath: "YOUR LEARNING PATH",
    modulesTitle: "Learning modules",
    modulesText: "Choose a module and start learning.",
    aboutLabel: "ABOUT THE PROJECT",
    aboutTitle: "About CSCA Math Prep",
    aboutText: "A project for independent preparation for the CSCA Mathematics exam.",
    backModules: "Back to modules",
    backLesson: "Back to lesson",
    openModule: "Open module",
    openLesson: "Study lesson",
    practice: "Practice",
    lesson: "Lesson",
    terms: "Mathematical terms",
    questions: "Practice questions",
    check: "Check answer",
    next: "Next question",
    correct: "Correct! Great job!",
    incorrect: "Not quite. Try again.",
    explanation: "Explanation",
    completed: "You answered this question correctly.",
    noQuestions: "There are no questions in this lesson yet.",
    question: "Question",
    of: "of",
    choose: "Choose the correct answer:"
  }
};

function t(key) {
  return translations[interfaceLanguage][key] || key;
}

// ------------------------------
// LANGUAGE SWITCH
// ------------------------------

function updateInterfaceLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[interfaceLanguage][key]) {
      element.textContent = translations[interfaceLanguage][key];
    }
  });

  document.querySelectorAll(".lang-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.lang === interfaceLanguage
    );
  });

  renderModules();
}

document.querySelectorAll(".lang-button").forEach(button => {
  button.addEventListener("click", () => {
    interfaceLanguage = button.dataset.lang;
    updateInterfaceLanguage();
  });
});

// ------------------------------
// SHOW AND HIDE SECTIONS
// ------------------------------

function showModules() {
  modulesSection.classList.remove("hidden");
  lessonView.classList.add("hidden");
  practiceView.classList.add("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showLessonView() {
  modulesSection.classList.add("hidden");
  lessonView.classList.remove("hidden");
  practiceView.classList.add("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPracticeView() {
  modulesSection.classList.add("hidden");
  lessonView.classList.add("hidden");
  practiceView.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ------------------------------
// RENDER MODULES
// ------------------------------

function renderModules() {
  if (!moduleList) return;

  moduleList.innerHTML = ALL_MODULES.map((module, index) => `
    <article class="module-card">
      <span class="module-number">MODULE ${index + 1}</span>
      <h3>${interfaceLanguage === "ru" ? module.titleRu : module.title}</h3>
      <p>${interfaceLanguage === "ru" ? module.descriptionRu : module.description}</p>
      <p>${module.lessons.length} ${interfaceLanguage === "ru" ? "урока" : "lessons"}</p>
      <button type="button" data-module-id="${module.id}">
        ${t("openModule")}
      </button>
    </article>
  `).join("");

  moduleList.querySelectorAll("[data-module-id]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.moduleId);
      const module = ALL_MODULES.find(item => item.id === id);

      if (module) openModule(module);
    });
  });
}

// ------------------------------
// OPEN MODULE
// ------------------------------

function openModule(module) {
  currentModule = module;

  lessonContainer.innerHTML = `
    <div class="lesson-card">
      <span class="eyebrow">MODULE ${module.id}</span>
      <h2>${interfaceLanguage === "ru" ? module.titleRu : module.title}</h2>
      <p>${interfaceLanguage === "ru" ? module.descriptionRu : module.description}</p>
    </div>

    ${module.lessons.map((lesson, index) => `
      <article class="module-card">
        <span class="module-number">${t("lesson")} ${index + 1}</span>
        <h3>${interfaceLanguage === "ru" ? lesson.titleRu : lesson.title}</h3>
        <button type="button" data-lesson-id="${lesson.id}">
          ${t("openLesson")}
        </button>
      </article>
    `).join("")}
  `;

  lessonContainer.querySelectorAll("[data-lesson-id]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.lessonId);
      const lesson = module.lessons.find(item => item.id === id);

      if (lesson) openLesson(lesson);
    });
  });

  showLessonView();
}

// ------------------------------
// OPEN LESSON
// ------------------------------

function openLesson(lesson) {
  currentLesson = lesson;
  answeredQuestions = new Set();

  const theory = lesson.theoryRu || lesson.theory || [];

  const theoryHTML = theory.map(paragraph => `
    <p>${paragraph}</p>
  `).join("");

  const termsHTML = (lesson.terms || []).map(term => `
    <tr>
      <td>${term.en}</td>
      <td>${term.zh}</td>
      <td>${term.ru}</td>
    </tr>
  `).join("");

  lessonContainer.innerHTML = `
    <article class="lesson-card">
      <span class="eyebrow">${t("lesson")}</span>
      <h2>${lesson.titleRu || lesson.title}</h2>

      <h3>${interfaceLanguage === "ru" ? "Теория" : "Theory"}</h3>
      ${theoryHTML}

      <h3>${t("terms")}</h3>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;text-align:left">
          <thead>
            <tr>
              <th style="padding:10px">English</th>
              <th style="padding:10px">中文</th>
              <th style="padding:10px">Русский</th>
            </tr>
          </thead>
          <tbody>
            ${termsHTML}
          </tbody>
        </table>
      </div>

      <button type="button" class="primary-button" id="start-practice">
        ${t("practice")}
      </button>
    </article>
  `;

  document.getElementById("start-practice").addEventListener("click", () => {
    currentQuestionIndex = 0;
    questionLanguage = "en";
    renderQuestion();
    showPracticeView();
  });

  showLessonView();
}

// ------------------------------
// RENDER PRACTICE QUESTION
// ------------------------------

function renderQuestion() {
  const questions = currentLesson.questions || [];

  if (questions.length === 0) {
    practiceContainer.innerHTML = `
      <div class="question-card">
        <p>${t("noQuestions")}</p>
      </div>
    `;
    return;
  }

  if (currentQuestionIndex >= questions.length) {
    practiceContainer.innerHTML = `
      <div class="question-card">
        <h2>${interfaceLanguage === "ru" ? "Практика завершена!" : "Practice completed!"}</h2>
        <p>${interfaceLanguage === "ru" ? "Ты прошёл(ла) все вопросы этого урока." : "You have completed all questions in this lesson."}</p>
        <p>${answeredQuestions.size} / ${questions.length}</p>
        <button type="button" class="primary-button" id="return-lesson">
          ${t("backLesson")}
        </button>
      </div>
    `;

    document.getElementById("return-lesson").addEventListener("click", () => {
      openLesson(currentLesson);
    });

    return;
  }

  const question = questions[currentQuestionIndex];

  const questionText = questionLanguage === "zh"
    ? question.questionZh || question.question
    : question.question;

  practiceContainer.innerHTML = `
    <article class="question-card">
      <span class="eyebrow">${t("practice")}</span>

      <h2>${t("question")} ${currentQuestionIndex + 1} ${t("of")} ${questions.length}</h2>

      <div style="display:flex;gap:8px;margin:15px 0">
        <button type="button" class="lang-button ${questionLanguage === "en" ? "active" : ""}" data-question-language="en">English</button>
        <button type="button" class="lang-button ${questionLanguage === "zh" ? "active" : ""}" data-question-language="zh">中文</button>
      </div>

      <h3>${questionText}</h3>
      <p>${t("choose")}</p>

      <div id="answer-options">
        ${question.options.map((option, index) => `
          <button type="button" class="question-option" data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="answer-feedback" class="feedback"></div>
      <div id="answer-explanation"></div>
      <div id="next-question-container"></div>
    </article>
  `;

  practiceContainer.querySelectorAll("[data-question-language]").forEach(button => {
    button.addEventListener("click", () => {
      questionLanguage = button.dataset.questionLanguage;
      renderQuestion();
    });
  });

  practiceContainer.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      checkAnswer(Number(button.dataset.answer));
    });
  });
}

// ------------------------------
// CHECK ANSWER
// ------------------------------

function checkAnswer(selectedIndex) {
  const question = currentLesson.questions[currentQuestionIndex];
  const feedback = document.getElementById("answer-feedback");
  const explanation = document.getElementById("answer-explanation");
  const nextContainer = document.getElementById("next-question-container");

  if (!feedback || !explanation || !nextContainer) return;

  const correct = selectedIndex === question.answer;

  feedback.textContent = correct ? t("correct") : t("incorrect");
  feedback.style.color = correct ? "#218653" : "#c94b4b";

  if (correct) {
    answeredQuestions.add(currentQuestionIndex);
  }

  const explanationText = interfaceLanguage === "ru"
    ? question.explanationRu || question.explanation
    : question.explanation;

  explanation.innerHTML = `
    <div style="margin-top:15px;padding:15px;background:#eaf1ff;border-radius:10px">
      <strong>${t("explanation")}:</strong>
      <p>${explanationText}</p>
    </div>
  `;

  practiceContainer.querySelectorAll("[data-answer]").forEach(button => {
    button.disabled = true;
    button.style.opacity = "0.65";

    if (Number(button.dataset.answer) === question.answer) {
      button.style.borderColor = "#218653";
      button.style.background = "#e7f7ee";
    }
  });

  nextContainer.innerHTML = `
    <button type="button" class="primary-button" id="next-question">
      ${t("next")}
    </button>
  `;

  document.getElementById("next-question").addEventListener("click", () => {
    currentQuestionIndex++;
    renderQuestion();
  });
}

// ------------------------------
// BACK BUTTONS
// ------------------------------

document.getElementById("back-to-modules").addEventListener("click", () => {
  renderModules();
  showModules();
});

document.getElementById("back-to-lesson").addEventListener("click", () => {
  if (currentLesson) {
    openLesson(currentLesson);
  } else {
    showModules();
  }
});

// ------------------------------
// INITIALIZE APPLICATION
// ------------------------------

updateInterfaceLanguage();
showModules();
