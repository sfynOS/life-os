
const main = document.getElementById("main-content");
const homeContent = main.innerHTML;

const today = document.getElementById("today");

const dateKey = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const todayKey = dateKey();

if (today) {
  today.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

// HOME PRIORITIES
const taskStorage = "lifeos_tasks";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(taskStorage));
    if (Array.isArray(saved)) return saved;
  } catch {}

  return [
    { name: "Study Economics", done: false },
    { name: "Complete workout", done: false },
    { name: "Read for 20 minutes", done: false }
  ];
}

let tasks = loadTasks();

function renderHome() {
  main.innerHTML = homeContent;

  const container = document.getElementById("tasks");
  const progress = document.getElementById("progress");
  const bar = document.getElementById("progress-bar");

  if (!container) return;

  container.innerHTML = "";

  tasks.forEach((task, index) => {
    const row = document.createElement("label");
    row.style.cssText =
      "display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #26262a;";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    const name = document.createElement("span");
    name.textContent = task.name;
    name.style.color = task.done ? "#85858d" : "#f5f5f5";
    name.style.textDecoration = task.done ? "line-through" : "none";

    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      localStorage.setItem(taskStorage, JSON.stringify(tasks));
      renderHome();
    });

    row.append(checkbox, name);
    container.appendChild(row);
  });

  const completed = tasks.filter(t => t.done).length;
  const percentage = tasks.length
    ? Math.round(completed / tasks.length * 100)
    : 0;

  if (progress) progress.textContent = percentage + "%";
  if (bar) bar.style.width = percentage + "%";

  const add = document.createElement("button");
  add.textContent = "+ Add priority";
  add.style.cssText =
    "margin-top:16px;padding:12px 16px;background:#202024;color:#d6b77a;border:1px solid #333;border-radius:10px;";

  add.addEventListener("click", () => {
    const name = prompt("Enter your priority:");
    if (name && name.trim()) {
      tasks.push({ name: name.trim(), done: false });
      localStorage.setItem(taskStorage, JSON.stringify(tasks));
      renderHome();
    }
  });

  container.after(add);
}

// HABITS MODULE
const habitStorage = "lifeos_habits";

function loadHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem(habitStorage));
    if (Array.isArray(saved)) return saved;
  } catch {}

  return [
    { id: 1, name: "Wake up early", completedDates: [] },
    { id: 2, name: "Study for 2 hours", completedDates: [] },
    { id: 3, name: "Exercise", completedDates: [] },
    { id: 4, name: "Read 10 pages", completedDates: [] }
  ];
}

let habits = loadHabits();

function saveHabits() {
  localStorage.setItem(habitStorage, JSON.stringify(habits));
}

function getStreak(dates) {
  const completed = new Set(dates);
  let check = new Date();

  if (!completed.has(dateKey(check))) {
    check.setDate(check.getDate() - 1);
  }

  let streak = 0;

  while (completed.has(dateKey(check))) {
    streak++;
    check.setDate(check.getDate() - 1);
  }

  return streak;
}

function renderHabits() {
  const completed = habits.filter(h =>
    h.completedDates.includes(todayKey)
  ).length;

  const percentage = habits.length
    ? Math.round(completed / habits.length * 100)
    : 0;

  main.innerHTML = `
    <section class="welcome">
      <p>LIFE OS / PERSONAL DEVELOPMENT</p>
      <h2>Habit Tracker</h2>
      <p style="color:#85858d;margin-top:8px">${todayKey}</p>
    </section>

    <section style="background:#151518;border:1px solid #26262a;border-radius:16px;padding:20px;margin-top:20px">
      <p style="color:#85858d">TODAY'S PROGRESS</p>
      <h2 id="habit-percentage" style="font-size:32px;margin:10px 0">${percentage}%</h2>
      <div style="height:7px;background:#26262a;border-radius:10px;overflow:hidden">
        <div id="habit-bar" style="height:100%;width:${percentage}%;background:#d6b77a"></div>
      </div>
      <p style="color:#85858d;margin-top:10px">${completed} of ${habits.length} habits completed</p>
    </section>

    <section style="margin-top:25px">
      <h3>MY DAILY HABITS</h3>
      <div id="habit-list"></div>
      <button id="add-habit" style="width:100%;margin-top:18px;padding:15px;background:#d6b77a;color:#0b0b0d;border:0;border-radius:12px;font-weight:bold">
        + Add New Habit
      </button>
    </section>
  `;

  const list = document.getElementById("habit-list");

  habits.forEach(habit => {
    const done = habit.completedDates.includes(todayKey);
    const streak = getStreak(habit.completedDates);

    const card = document.createElement("div");
    card.style.cssText =
      "display:flex;align-items:center;gap:12px;padding:16px;margin-top:12px;background:#151518;border:1px solid #26262a;border-radius:12px;";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = done;
    checkbox.style.cssText = "width:20px;height:20px;accent-color:#d6b77a;";

    const details = document.createElement("div");
    details.style.flex = "1";

    const name = document.createElement("div");
    name.textContent = habit.name;
    name.style.cssText =
      `color:${done ? "#85858d" : "#f5f5f5"};font-weight:600;${done ? "text-decoration:line-through;" : ""}`;

    const streakText = document.createElement("small");
    streakText.textContent = `🔥 ${streak} day streak`;
    streakText.style.color = "#85858d";

    details.append(name, streakText);

    const remove = document.createElement("button");
    remove.textContent = "×";
    remove.style.cssText =
      "background:transparent;color:#85858d;border:0;font-size:24px;padding:5px 10px;";

    checkbox.addEventListener("change", () => {
      const dates = habit.completedDates;

      if (checkbox.checked && !dates.includes(todayKey)) {
        dates.push(todayKey);
      } else {
        habit.completedDates = dates.filter(d => d !== todayKey);
      }

      saveHabits();
      renderHabits();
    });

    remove.addEventListener("click", () => {
      if (confirm(`Delete "${habit.name}"?`)) {
        habits = habits.filter(h => h.id !== habit.id);
        saveHabits();
        renderHabits();
      }
    });

    card.append(checkbox, details, remove);
    list.appendChild(card);
  });

  document.getElementById("add-habit").addEventListener("click", () => {
    const name = prompt("What habit do you want to build?");

    if (name && name.trim()) {
      habits.push({
        id: Date.now(),
        name: name.trim(),
        completedDates: []
      });

      saveHabits();
      renderHabits();
    }
  });
}

// NAVIGATION
const pages = {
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
    renderHome();
    return;
  }

  if (page === "habits") {
    renderHabits();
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
      <button id="back-home" style="margin-top:25px;padding:13px 20px;background:#d6b77a;color:#0b0b0d;border:0;border-radius:10px">
        Back to Home
      </button>
    </section>
  `;

  document.getElementById("back-home")
    .addEventListener("click", () => openPage("home"));
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) openPage(button.dataset.page);
});

// OFFLINE SUPPORT
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error(error));
  });
}

renderHome();
