const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks = [];

// Add task
addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({ text, done: false });
  input.value = "";
  renderTasks();
});

// Render tasks
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = task.done ? "done" : "";

    span.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}