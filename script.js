const tabButtons = document.querySelectorAll(".tab-button");
const faqPanels = document.querySelectorAll(".faq-panel");
const faqDetails = document.querySelectorAll(".faq-panel details");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;

    tabButtons.forEach((item) => item.classList.remove("active"));
    faqPanels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");
    document.querySelector(`[data-panel="${target}"]`)?.classList.add("active");
  });
});

faqDetails.forEach((detail) => {
  detail.addEventListener("click", (event) => {
    const target = event.target;
    if (target.closest("summary") || target.closest("a") || target.closest("button")) {
      return;
    }

    event.preventDefault();
    detail.open = !detail.open;
  });
});

const fields = {
  emotion: document.getElementById("emotion-input"),
  body: document.getElementById("body-input"),
  task: document.getElementById("task-input"),
  step: document.getElementById("step-input"),
};

const saveButton = document.getElementById("save-tools");
const saveStatus = document.getElementById("save-status");
const storageKey = "emotional-healing-corner-tools";
const hasToolArea =
  fields.emotion &&
  fields.body &&
  fields.task &&
  fields.step &&
  saveButton &&
  saveStatus;

function loadSavedTools() {
  if (!hasToolArea) return;
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    fields.emotion.value = data.emotion || "";
    fields.body.value = data.body || "";
    fields.task.value = data.task || "";
    fields.step.value = data.step || "";
  } catch (error) {
    saveStatus.textContent = "本地记录读取失败。";
  }
}

function saveTools() {
  if (!hasToolArea) return;
  try {
    const payload = {
      emotion: fields.emotion.value.trim(),
      body: fields.body.value.trim(),
      task: fields.task.value.trim(),
      step: fields.step.value.trim(),
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(storageKey, JSON.stringify(payload));
    saveStatus.textContent = "已保存到当前浏览器。";
  } catch (error) {
    saveStatus.textContent = "保存失败，可能是浏览器限制了本地存储。";
  }
}

if (hasToolArea) {
  saveButton.addEventListener("click", saveTools);
  loadSavedTools();
}

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
