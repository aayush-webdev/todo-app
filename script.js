// Select DOM elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Try to load saved todos from local storage (if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save current todos array to local storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a DOM node for a todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement('li');

    // Checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', () => {
        todo.completed = checkbox.checked;
        saveTodos();
        render();
    });

    // Text of the todo
    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 10px';
    textSpan.style.cursor = 'pointer';
    textSpan.style.textDecoration = todo.completed ? 'line-through' : 'none';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.style.marginRight = '8px';
    editBtn.addEventListener('click', () => {
        const newText = prompt('Edit todo:', todo.text);
        if (newText !== null && newText.trim() !== '') {
            todo.text = newText.trim();
            saveTodos();
            render();
        }
    });

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        saveTodos();
        render();
    });

    // Append everything
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    return li;
}

// Render the whole todos list from the todos array
function render() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        todoList.appendChild(node);
    });
}

// Add new todo
function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text: text, completed: false });
    input.value = '';
    saveTodos();
    render();
}

// Add event listener to the Add button
addBtn.addEventListener('click', addTodo);

// Allow pressing Enter key to add todo
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Initial render
render();
