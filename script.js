// Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load Todos from localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
renderTodos();

// Add Todo
addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (text !== '') {
    todos.push({ text, completed: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
  }
});

// Render Todos
function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = todo.completed;
    check.addEventListener('change', () => toggleComplete(index));
    
    const span = document.createElement('span');
    span.textContent = todo.text;
    if (todo.completed) span.classList.add('completed');
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-outline-danger btn-sm';
    deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
    deleteBtn.addEventListener('click', () => deleteTodo(index));
    
    const leftDiv = document.createElement('div');
    leftDiv.className = 'd-flex align-items-center gap-2';
    leftDiv.appendChild(check);
    leftDiv.appendChild(span);
    
    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    
    todoList.appendChild(li);
  });
}

// Toggle Complete
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

// Delete Todo
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Save to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}