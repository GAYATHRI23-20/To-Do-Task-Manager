// ---------- State ----------
// Each task is an object: { id, text, completed }
let tasks = [];

// ---------- DOM References ----------
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const searchInput = document.getElementById('searchInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');

const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const pendingCount = document.getElementById('pendingCount');

// ---------- Add Task ----------
function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return; // ignore empty input

  const newTask = {
    id: Date.now(), // simple unique id based on timestamp
    text: text,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = '';
  taskInput.focus();
  render();
}

addBtn.addEventListener('click', addTask);

// allow pressing Enter to add a task
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// ---------- Toggle Completed ----------
function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  render();
}

// ---------- Delete Task ----------
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  render();
}

// ---------- Edit Task ----------
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const newText = prompt('Edit task:', task.text);
  if (newText === null) return; // user cancelled
  const trimmed = newText.trim();
  if (trimmed === '') return; // ignore empty edits

  tasks = tasks.map(t => t.id === id ? { ...t, text: trimmed } : t);
  render();
}

// ---------- Search ----------
searchInput.addEventListener('input', render);

// ---------- Render ----------
function render() {
  const query = searchInput.value.trim().toLowerCase();

  // filter tasks by search query (case-insensitive)
  const visibleTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(query)
  );

  // clear current list
  taskList.innerHTML = '';

  if (visibleTasks.length === 0) {
    emptyState.classList.remove('hidden');
    emptyState.textContent = tasks.length === 0
      ? 'No tasks yet. Add your first task above.'
      : 'No tasks match your search.';
  } else {
    emptyState.classList.add('hidden');
  }

  visibleTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
      <span class="task-text"></span>
      <span class="task-status">${task.completed ? 'Done' : 'Pending'}</span>
      <div class="task-actions">
        <button class="icon-btn edit-btn">Edit</button>
        <button class="icon-btn delete delete-btn">Delete</button>
      </div>
    `;

    // set text safely (avoids HTML injection from user input)
    li.querySelector('.task-text').textContent = task.text;

    // wire up events for this specific task
    li.querySelector('.task-checkbox').addEventListener('change', () => toggleComplete(task.id));
    li.querySelector('.edit-btn').addEventListener('click', () => editTask(task.id));
    li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(li);
  });

  updateCounters();
}

// ---------- Counters ----------
function updateCounters() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

// ---------- Initial Render ----------
render();
