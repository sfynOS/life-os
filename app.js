
const today = document.getElementById("today");
const tasksContainer = document.getElementById("tasks");
const progressText = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");

today.textContent = new Date().toLocaleDateString(
  "en-US",
  {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }
);

let tasks = JSON.parse(
  localStorage.getItem("lifeos_tasks") || "null"
);

if (!tasks) {
  tasks = [
    { name: "Study Economics", done: false },
    { name: "Complete workout", done: false },
    { name: "Read for 20 minutes", done: false }
  ];
}

function saveTasks() {
  localStorage.setItem(
    "lifeos_tasks",
    JSON.stringify(tasks)
  );
}

function updateProgress() {
  const completed = tasks.filter(
    task => task.done
  ).length;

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

    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "12px";
    row.style.padding = "14px 0";
    row.style.borderBottom = "1px solid #26262a";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    const name = document.createElement("span");
    name.textContent = task.name;
    name.style.color = task.done ? "#85858d" : "#f5f5f5";
    name.style.textDecoration = task.done
      ? "line-through"
      : "none";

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
addButton.style.cssText =
  "margin-top:16px;padding:12px 16px;" +
  "background:#202024;color:#d6b77a;" +
  "border:1px solid #333;border-radius:10px;";

addButton.addEventListener("click", () => {
  const name = prompt("Enter your priority:");

  if (name && name.trim()) {
    tasks.push({
      name: name.trim(),
      done: false
    });

    saveTasks();
    renderTasks();
  }
});

tasksContainer.after(addButton);

renderTasks();

// Basic section navigation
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

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});
