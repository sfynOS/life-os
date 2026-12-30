
const today = document.getElementById("today");
const tasksContainer = document.getElementById("tasks");
const progressText = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");

today.textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});

const storageKey = "lifeos_tasks";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [
      { name: "Study Economics", done: false },
      { name: "Complete workout", done: false },
      { name: "Read for 20 minutes", done: false }
    ];
  } catch {
    return [
      { name: "Study Economics", done: false },
      { name: "Complete workout", done: false },
      { name: "Read for 20 minutes", done: false }
    ];
  }
}

let tasks = loadTasks();

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function updateProgress() {
  const completed = tasks.filter(task => task.done).length;

  const percentage = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  progressText.textContent = percentage + "%";
  progressBar.style.width = percentage + "%";
}

function renderTasks() {
  tasksContainer.innerHTML = "";

  tasks.forEach((task, index) => {
    const row = document.createElement("label");
    row.style.cssText = `
      display:flex;
      align-items:center;
      gap:12px;
      padding:14px 0;
      border-bottom:1px solid #26262a;
    `;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    const name = document.createElement("span");
    name.textContent = task.name;
    name.style.color = task.done ? "#85858d" : "#f5f5f5";
    name.style.textDecoration = task.done ? "line-through" : "none";

    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    row.append(checkbox, name);
    tasksContainer.appendChild(row);
  });

  updateProgress();
}

const addButton = document.createElement("button");
addButton.textContent = "+ Add priority";
addButton.style.cssText = `
  margin-top:16px;
  padding:12px 16px;
  background:#202024;
  color:#d6b77a;
  border:1px solid #333;
  border-radius:10px;
`;

addButton.addEventListener("click", () => {
  const name = prompt("Enter your priority:");

  if (name && name.trim()) {
    tasks.push({ name: name.trim(), done: false });
    saveTasks();
    renderTasks();
  }
});

tasksContainer.after(addButton);

const main = document.getElementById("main-content");
const homeContent = main.innerHTML;

const pages = {
  habits: "Your daily habits and streaks.",
  academics: "Your Accounting, Economics and Business workspace.",
  fitness: "Your fitness and body progress.",
  finance: "Your savings and expenses.",
  journal: "Your private journal.",
  statistics: "Your personal progress analytics.",
  focus: "Your focus timer.",
  calendar: "Your calendar and reminders."
};

function openPage(page) {
  if (page === "home") {
    main.innerHTML = homeContent;
    renderTasks();
    return;
  }

  if (!pages[page]) return;

  main.innerHTML = `
    <section class="welcome">
      <p>LIFE OS / WORKSPACE</p>
      <h2>${pages[page]}</h2>
      <p style="margin-top:20px;color:#85858d">
        This module will be developed next.
      </p>
      <button id="back-home"
        style="margin-top:25px;padding:13px 20px;
        background:#d6b77a;color:#0b0b0d;
        border:0;border-radius:10px">
        Back to Home
      </button>
    </section>
  `;

  document.getElementById("back-home")
    .addEventListener("click", () => openPage("home"));
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-page]");

  if (button) {
    openPage(button.dataset.page);
  }
});

if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error("Service worker error:", error));
  });
}

renderTasks();
