const API_URL = "https://task-management-system-2wo2.onrender.com/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");
const sortSelect = document.getElementById("sortSelect");

async function loadStats() {
  try {
    const res = await fetch(`${API_URL}/stats`);
    const result = await res.json();
    const data = result.data || result;

    document.getElementById("totalCount").textContent = data.total ?? 0;
    document.getElementById("pendingCount").textContent = data.pending ?? 0;
    document.getElementById("progressCount").textContent = data.inProgress ?? 0;
    document.getElementById("completedCount").textContent = data.completed ?? 0;
  } catch (err) {
    console.error("Stats error:", err);
  }
}

async function loadTasks() {
  taskList.innerHTML = `<p class="empty">Loading tasks...</p>`;

  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.append("search", searchInput.value.trim());
  if (filterStatus.value) params.append("status", filterStatus.value);
  if (filterPriority.value) params.append("priority", filterPriority.value);
  if (sortSelect.value) params.append("sort", sortSelect.value);

  try {
    const res = await fetch(`${API_URL}?${params.toString()}`);
    const result = await res.json();
    const tasks = result.data || result;

    if (!Array.isArray(tasks) || tasks.length === 0) {
      taskList.innerHTML = `<p class="empty">No tasks found.</p>`;
      return;
    }

    taskList.innerHTML = tasks
      .map(
        (task) => `
      <div class="task-item">
        <div>
          <h3>${task.title}</h3>
          <p>${task.description || ""}</p>
          <div class="task-meta">
            <span class="badge ${task.priority}">${task.priority}</span>
            <span>Status: <strong>${task.status}</strong></span>
            ${task.dueDate ? ` | Due: ${task.dueDate.slice(0, 10)}` : ""}
          </div>
        </div>
        <div class="task-actions">
          ${
            task.status !== "Completed"
              ? `<button class="btn-complete" onclick="markCompleted('${task._id}')">Done</button>`
              : ""
          }
          <button class="btn-delete" onclick="deleteTask('${task._id}')">Delete</button>
        </div>
      </div>
    `
      )
      .join("");
  } catch (err) {
    taskList.innerHTML = `<p class="empty">Failed to load tasks. Check if the backend is awake.</p>`;
    console.error(err);
  }
}

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    priority: document.getElementById("priority").value,
    status: document.getElementById("status").value,
    dueDate: document.getElementById("dueDate").value || undefined,
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  taskForm.reset();
  loadTasks();
  loadStats();
});

async function markCompleted(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Completed" }),
  });
  loadTasks();
  loadStats();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadTasks();
  loadStats();
}

searchInput.addEventListener("input", loadTasks);
filterStatus.addEventListener("change", loadTasks);
filterPriority.addEventListener("change", loadTasks);
sortSelect.addEventListener("change", loadTasks);

loadTasks();
loadStats();