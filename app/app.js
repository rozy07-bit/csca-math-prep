import { ALL_MODULES } from "./data/module1.js";

const views = ["home", "module", "lesson", "about"];

let currentModule = null;
let currentLesson = null;

function showView(name) {
  views.forEach(view => {
    document.getElementById(`view-${view}`).classList.toggle(
      "active",
      view === name
    );
  });
}

function renderModules() {
  const grid = document.getElementById("modules-grid");

  grid.innerHTML = ALL_MODULES.map((module, index) => `
    <article class="module-card">
      <h3>${module.title}</h3>
      <p>${module.description}</p>
      <p>Уроков: ${module.lessons.length}</p>
      <button data-module="${index}">Открыть модуль</button>
    </article>
  `).join("");

  grid.querySelectorAll("[data-module]").forEach(button => {
    button.addEventListener("click", () => {
      openModule(Number(button.dataset.module));
    });
  });
}

function openModule(index) {
  currentModule = ALL_MODULES[index];

  document.getElementById("module-header").innerHTML = `
    <div class="card">
      <h1>${currentModule.title}</h1>
      <p>${currentModule.description}</p>
    </div>
  `;

  const list = document.getElementById("lessons-list");

  if (!currentModule.lessons.length) {
    list.innerHTML = `
      <div class="lesson-card">
        <h3>Материалы готовятся</h3>
        <p>Этот модуль будет добавлен позже.</p>
      </div>
    `;
  } else {
    list.innerHTML = currentModule.lessons.map((lesson, index) => `
      <article class="lesson-card">
        <h3>${lesson.title}</h3>
        <button data-lesson="${index}">Начать урок</button>
      </article>
    `).join("");

    list.querySelectorAll("[data-lesson]").forEach(button => {
      button.addEventListener("click", () => {
        openLesson(Number(button.dataset.lesson));
      });
    });
  }

  showView("module");
}

function openLesson(index) {
  currentLesson = currentModule.lessons[index];

  document.getElementById("lesson-container").innerHTML = `
    <article class="card">
      <h1>${currentLesson.title}</h1>

      <h2>Теория</h2>
      <p>${currentLesson.theory}</p>

      <h2>Пример</h2>
      <p>${currentLesson.example}</p>

      <h2>Practice</h2>
      <p>${currentLesson.question}</p>

      <div id="answers">
        ${currentLesson.options.map((option, i) => `
          <button class="answer-option" data-answer="${i}">
            ${option}
          </button>
        `).join("")}
      </div>

      <div id="feedback"></div>
    </article>
  `;

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.answer);
      const feedback = document.getElementById("feedback");

      if (selected === currentLesson.answer) {
        feedback.innerHTML = `
          <div class="feedback">
            <strong>Правильно!</strong>
            <p>${currentLesson.explanation}</p>
          </div>
        `;
      } else {
        feedback.innerHTML = `
          <div class="feedback">
            <strong>Попробуй ещё раз.</strong>
            <p>Подумай над условием задачи.</p>
          </div>
        `;
      }
    });
  });

  showView("lesson");
}

document.getElementById("nav-home").addEventListener("click", () => {
  showView("home");
});

document.getElementById("nav-modules").addEventListener("click", () => {
  showView("home");
});

document.getElementById("nav-about").addEventListener("click", () => {
  showView("about");
});

document.getElementById("btn-start-learning").addEventListener("click", () => {
  showView("home");
  document.getElementById("modules-grid").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("btn-back-to-module").addEventListener("click", () => {
  showView("module");
});

document.querySelectorAll("[data-back='home']").forEach(button => {
  button.addEventListener("click", () => showView("home"));
});

renderModules();

