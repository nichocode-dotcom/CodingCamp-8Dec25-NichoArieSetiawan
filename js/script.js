const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoForm = document.getElementById('todo-form');
const todoList = document.querySelector('.todo-list');
const filterOption = document.querySelector('.filter-select');
const deleteAllBtn = document.getElementById('delete-all-btn');
const emptyMessage = document.getElementById('empty-message');

document.addEventListener('DOMContentLoaded', () => {
    setDefaultDate();
    checkEmptyState(); 
});
todoForm.addEventListener('submit', addTodo); 
todoList.addEventListener('click', handleItemClick);
filterOption.addEventListener('change', filterTodo);
deleteAllBtn.addEventListener('click', deleteAllTodos);

function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}


function checkEmptyState() {
    if (todoList.children.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
    }
}

function addTodo(event) {
    event.preventDefault(); 

    if (todoInput.value.trim() === "" || dateInput.value === "") {
        alert("Please fill in the task name and date correctly.");
        return;
    }

    const todoRow = document.createElement('li');
    todoRow.classList.add('todo-item-row'); 

    todoRow.innerHTML = `
        <span class="task-text">${todoInput.value}</span>
        <span class="task-date">${dateInput.value}</span>
        <span class="task-status">Active</span>
        <div class="task-actions">
            <button class="btn-action btn-check" title="Complete">
                <i class="fas fa-check"></i>
            </button>
            <button class="btn-action btn-trash" title="Delete">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;

    todoList.appendChild(todoRow);
    todoInput.value = "";
    setDefaultDate();
    checkEmptyState(); 
}

function handleItemClick(e) {
    const item = e.target;
    const actionBtn = item.closest('.btn-action');
    
    if (!actionBtn) return; 

    const todoRow = actionBtn.closest('.todo-item-row');
    const statusSpan = todoRow.querySelector('.task-status');

    if (actionBtn.classList.contains('btn-trash')) {
        todoRow.style.opacity = '0';
        setTimeout(() => {
            todoRow.remove();
            checkEmptyState(); 
        }, 300);
    }

    if (actionBtn.classList.contains('btn-check')) {
        todoRow.classList.toggle('completed');
        if(todoRow.classList.contains('completed')) {
            statusSpan.innerText = "Completed";
        } else {
            statusSpan.innerText = "Active";
        }
    }
}

function filterTodo(e) {
    const todos = todoList.childNodes;
    
    todos.forEach(function(todo) {
        if (todo.nodeType === 1 && todo.classList.contains('todo-item-row')) { 
            switch (e.target.value) {
                case "all":
                    todo.style.display = "grid"; 
                    break;
                case "completed":
                    if (todo.classList.contains('completed')) {
                        todo.style.display = "grid";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
                case "uncompleted":
                    if (!todo.classList.contains('completed')) {
                        todo.style.display = "grid";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
            }
        }
    });
}

function deleteAllTodos() {
    const todos = todoList.querySelectorAll('.todo-item-row');
    if (todos.length === 0) {
        alert("No tasks to delete.");
        return;
    }

    if(confirm("Are you sure you want to delete ALL tasks?")) {
        todoList.innerHTML = '';
        checkEmptyState(); 
    }
}