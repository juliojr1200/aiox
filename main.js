// State
let tasks = JSON.parse(localStorage.getItem('devtask_flow_tasks')) || [];

// DOM Elements
const taskForm = document.getElementById('task-form');
const colPendente = document.getElementById('col-pendente');
const colAndamento = document.getElementById('col-andamento');
const colConcluida = document.getElementById('col-concluida');
const dashboard = document.getElementById('dashboard');

const filterPriority = document.getElementById('filter-priority');
const filterStatus = document.getElementById('filter-status');
const filterCategory = document.getElementById('filter-category');

// Initialize
function init() {
  taskForm.addEventListener('submit', handleAddTask);
  filterPriority.addEventListener('change', renderBoard);
  filterStatus.addEventListener('change', renderBoard);
  filterCategory.addEventListener('change', renderBoard);
  
  renderBoard();
}

// Persist
function saveTasks() {
  localStorage.setItem('devtask_flow_tasks', JSON.stringify(tasks));
  renderBoard();
}

// Add Task
function handleAddTask(e) {
  e.preventDefault();
  
  const newTask = {
    id: Date.now().toString(),
    title: document.getElementById('title').value,
    desc: document.getElementById('desc').value,
    priority: document.getElementById('priority').value,
    status: document.getElementById('status').value,
    deadline: document.getElementById('deadline').value,
    category: document.getElementById('category').value,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  saveTasks();
  taskForm.reset();
}

// Delete Task
window.deleteTask = function(id) {
  if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
  }
}

// Move Task
window.moveTask = function(id, newStatus) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status = newStatus;
    saveTasks();
  }
}

// Render Board
function renderBoard() {
  const fPriority = filterPriority.value;
  const fStatus = filterStatus.value;
  const fCategory = filterCategory.value;

  // Filter tasks
  const filteredTasks = tasks.filter(t => {
    const matchPriority = fPriority === 'All' || t.priority === fPriority;
    const matchStatus = fStatus === 'All' || t.status === fStatus;
    const matchCategory = fCategory === 'All' || t.category === fCategory;
    return matchPriority && matchStatus && matchCategory;
  });

  // Clear columns
  colPendente.innerHTML = '';
  colAndamento.innerHTML = '';
  colConcluida.innerHTML = '';

  // Distribute
  filteredTasks.forEach(task => {
    const card = createTaskCard(task);
    if (task.status === 'Pendente') colPendente.appendChild(card);
    else if (task.status === 'Em andamento') colAndamento.appendChild(card);
    else if (task.status === 'Concluída') colConcluida.appendChild(card);
  });

  renderDashboard();
}

// Create Card HTML
function createTaskCard(task) {
  const div = document.createElement('div');
  div.className = 'task-card';
  
  const prioClass = task.priority === 'Baixa' ? 'badge-pri-baixa' : task.priority === 'Média' ? 'badge-pri-media' : 'badge-pri-alta';
  
  // Ações de mover
  let moveActions = '';
  if (task.status !== 'Pendente') {
    moveActions += `<button class="btn-icon" title="Mover para Pendente" onclick="moveTask('${task.id}', 'Pendente')">⏪</button>`;
  }
  if (task.status !== 'Em andamento') {
    moveActions += `<button class="btn-icon" title="Mover para Andamento" onclick="moveTask('${task.id}', 'Em andamento')">▶️</button>`;
  }
  if (task.status !== 'Concluída') {
    moveActions += `<button class="btn-icon" title="Mover para Concluído" onclick="moveTask('${task.id}', 'Concluída')">✅</button>`;
  }

  div.innerHTML = `
    <div class="task-header">
      <div class="task-title">${task.title}</div>
    </div>
    <div class="task-badges">
      <span class="badge ${prioClass}">${task.priority}</span>
      <span class="badge badge-cat">${task.category}</span>
    </div>
    <div class="task-desc">${task.desc || 'Sem descrição'}</div>
    <div class="task-footer">
      <span>📅 ${new Date(task.deadline).toLocaleDateString('pt-BR')}</span>
      <div class="task-actions">
        ${moveActions}
        <button class="btn-icon btn-delete" title="Excluir" onclick="deleteTask('${task.id}')">🗑️</button>
      </div>
    </div>
  `;
  return div;
}

// Render Dashboard Stats
function renderDashboard() {
  const total = tasks.length;
  const pendentes = tasks.filter(t => t.status === 'Pendente').length;
  const andamento = tasks.filter(t => t.status === 'Em andamento').length;
  const concluidas = tasks.filter(t => t.status === 'Concluída').length;
  
  // Vamos considerar urgente aquilo que é Prioridade Alta e NÃO está concluído
  const urgentes = tasks.filter(t => t.priority === 'Alta' && t.status !== 'Concluída').length;

  dashboard.innerHTML = `
    <div class="stat-badge">Total: <strong>${total}</strong></div>
    <div class="stat-badge">Pendentes: <strong>${pendentes}</strong></div>
    <div class="stat-badge">Andamento: <strong>${andamento}</strong></div>
    <div class="stat-badge">Concluídas: <strong>${concluidas}</strong></div>
    <div class="stat-badge ${urgentes > 0 ? 'urgent' : ''}">Urgentes: <strong>${urgentes}</strong></div>
  `;
}

// Boot
init();
