const taskList = document.getElementById("taskList");
const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingTaskId = null;
let currentPage = "tasks";
let calendarDate = new Date();

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showStatistics() {
  document.getElementById("totalTasks").textContent = tasks.length;

  document.getElementById("doneTasks").textContent = tasks.filter(
    (task) => task.status === "done"
  ).length;

  document.getElementById("progressTasks").textContent = tasks.filter(
    (task) => task.status === "progress"
  ).length;

  document.getElementById("importantTasks").textContent = tasks.filter(
    (task) => task.priority === "Haute" && task.status !== "done"
  ).length;
}

function showTasks() {
  let list = [...tasks];
  if (currentPage === "important") {
    list = list.filter((task) => task.priority === "Haute");
  } else if (currentPage === "completed") {
    list = list.filter((task) => task.status === "done");
  } else {
    list = list.filter((task) => task.status !== "done");
  }
  const searchText = document.getElementById("taskSearch").value.toLowerCase();
  list = list.filter((task) => task.name.toLowerCase().includes(searchText));

  const priority = document.getElementById("priorityFilter").value;
  if (priority !== "all") {
    list = list.filter((task) => task.priority === priority);
  }
  const sortType = document.getElementById("sortFilter").value;

  if (sortType === "date") {
    list.sort((a, b) => a.date.localeCompare(b.date));
  } else {
    const order = { Haute: 1, Moyenne: 2, Basse: 3 };
    list.sort((a, b) => order[a.priority] - order[b.priority]);
  }

  taskList.innerHTML = "";

  list.forEach((task) => {
    const item = document.createElement("div");
    item.className = "task-item";

    if (task.status === "done") {
      item.classList.add("completed");
    }

    item.innerHTML = `
            <input type="checkbox" ${task.status === "done" ? "checked" : ""}
                   onchange="changeStatus('${task.id}', this.checked)">

            <div class="task-info">
                <h3>${escapeHTML(task.name)}</h3>
                <p>${escapeHTML(task.description)}</p>
                <span class="task-date">Date : ${task.date}</span>
            </div>

            <span class="priority ${task.priority}">${task.priority}</span>

            <div class="task-buttons">
                <button onclick="editTask('${
                  task.id
                }')" title="Modifier">✎</button>
                <button onclick="deleteTask('${
                  task.id
                }')" title="Supprimer">×</button>
            </div>
        `;

    taskList.appendChild(item);
  });

  document.getElementById("emptyMessage").hidden = list.length > 0;
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, (character) => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return characters[character];
  });
}

function openForm() {
  editingTaskId = null;
  taskForm.reset();
  document.getElementById("formTitle").textContent = "Nouvelle tâche";
  document.getElementById("taskDate").value = new Date()
    .toISOString()
    .slice(0, 10);
  taskModal.hidden = false;
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const task = {
    id: editingTaskId || Date.now().toString(),
    name: document.getElementById("taskName").value.trim(),
    description: document.getElementById("taskDescription").value.trim(),
    date: document.getElementById("taskDate").value,
    priority: document.getElementById("taskPriority").value,
    status: document.getElementById("taskStatus").value,
  };

  if (editingTaskId) {
    tasks = tasks.map((oldTask) =>
      oldTask.id === editingTaskId ? task : oldTask
    );
  } else {
    tasks.push(task);
  }

  saveTasks();
  closeForm();
  refreshPage();
});

function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  editingTaskId = id;

  document.getElementById("formTitle").textContent = "Modifier la tâche";
  document.getElementById("taskName").value = task.name;
  document.getElementById("taskDescription").value = task.description;
  document.getElementById("taskDate").value = task.date;
  document.getElementById("taskPriority").value = task.priority;
  document.getElementById("taskStatus").value = task.status;

  taskModal.hidden = false;
}

function deleteTask(id) {
  if (!confirm("Voulez-vous supprimer cette tâche ?")) return;

  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  refreshPage();
}

function changeStatus(id, isChecked) {
  const task = tasks.find((task) => task.id === id);

  if (task) {
    task.status = isChecked ? "done" : "todo";
    saveTasks();
    refreshPage();
  }
}

function closeForm() {
  taskModal.hidden = true;
  editingTaskId = null;
}

function changePage(page) {
  currentPage = page;

  document.getElementById("tasksPage").hidden = page === "calendar";
  document.getElementById("calendarPage").hidden = page !== "calendar";
  document.querySelector(".statistics").hidden = page === "calendar";

  const titles = {
    tasks: "Mes tâches",
    calendar: "Calendrier",
    important: "Tâches importantes",
    completed: "Tâches terminées",
  };

  document.getElementById("pageTitle").textContent = titles[page];

  document.querySelectorAll(".menu-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  if (page === "calendar") {
    showCalendar();
  } else {
    showTasks();
  }
}

function showCalendar() {
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  document.getElementById("monthName").textContent =
    calendarDate.toLocaleDateString("fr-FR", {
      month: "long",
      year: "numeric",
    });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendar = document.getElementById("calendarGrid");
  calendar.innerHTML = "";

  const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

  weekDays.forEach((day) => {
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    cell.innerHTML = `<strong>${day}</strong>`;
    calendar.appendChild(cell);
  });
  for (let i = 0; i < firstDay; i++) {
    calendar.appendChild(document.createElement("div"));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    cell.innerHTML = `<strong>${day}</strong>`;

    tasks.forEach((task) => {
      const taskDate = new Date(task.date + "T00:00:00");

      if (
        taskDate.getDate() === day &&
        taskDate.getMonth() === month &&
        taskDate.getFullYear() === year
      ) {
        const event = document.createElement("div");
        event.className = "calendar-task";
        event.textContent = task.name;
        cell.appendChild(event);
      }
    });

    calendar.appendChild(cell);
  }
}

function refreshPage() {
  showStatistics();

  if (currentPage === "calendar") {
    showCalendar();
  } else {
    showTasks();
  }
}

document.getElementById("addTaskButton").addEventListener("click", openForm);
document.getElementById("closeModal").addEventListener("click", closeForm);
document.getElementById("cancelButton").addEventListener("click", closeForm);

document
  .getElementById("taskModal")
  .addEventListener("click", function (event) {
    if (event.target === taskModal) closeForm();
  });

document.querySelectorAll(".menu-link").forEach((button) => {
  button.addEventListener("click", function () {
    changePage(this.dataset.page);
  });
});

document.getElementById("taskSearch").addEventListener("input", showTasks);
document.getElementById("searchInput").addEventListener("input", function () {
  document.getElementById("taskSearch").value = this.value;
  showTasks();
});

document.getElementById("priorityFilter").addEventListener("change", showTasks);
document.getElementById("sortFilter").addEventListener("change", showTasks);

document.getElementById("previousMonth").addEventListener("click", function () {
  calendarDate.setMonth(calendarDate.getMonth() - 1);
  showCalendar();
});

document.getElementById("nextMonth").addEventListener("click", function () {
  calendarDate.setMonth(calendarDate.getMonth() + 1);
  showCalendar();
});

refreshPage();
