// script daftar tugas

// ambil elemen
var form = document.getElementById('todo-form');
var todoInput = document.getElementById('todo-input');
var dateInput = document.getElementById('date-input');
var taskError = document.getElementById('task-error');
var dateError = document.getElementById('date-error');
var todoList = document.getElementById('todo-list');
var emptyState = document.getElementById('empty-state');
var filterButtons = document.querySelectorAll('.filter-btn');
var allCount = document.getElementById('all-count');
var pendingCount = document.getElementById('pending-count');
var completedCount = document.getElementById('completed-count');

// simpan tugas di array
var todos = [];
var currentFilter = 'all';

// tambah tugas
function addTodo(text, date) {
    var todo = {
        id: Date.now(),
        text: text,
        date: date,
        completed: false
    };
    todos.push(todo);
    renderTodos();
    updateCounts();
}

// hapus tugas
function deleteTodo(id) {
    var newTodos = [];
    for (var i = 0; i < todos.length; i++) {
        if (todos[i].id !== id) {
            newTodos.push(todos[i]);
        }
    }
    todos = newTodos;
    renderTodos();
    updateCounts();
}

// tandai selesai
function toggleTodo(id) {
    for (var i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].completed = !todos[i].completed;
        }
    }
    renderTodos();
    updateCounts();
}

// tampilkan tugas
function renderTodos() {
    todoList.innerHTML = '';
    
    var filteredTodos = [];
    for (var i = 0; i < todos.length; i++) {
        if (currentFilter === 'all') {
            filteredTodos.push(todos[i]);
        } else if (currentFilter === 'pending' && !todos[i].completed) {
            filteredTodos.push(todos[i]);
        } else if (currentFilter === 'completed' && todos[i].completed) {
            filteredTodos.push(todos[i]);
        }
    }
    
    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
    
    for (var i = 0; i < filteredTodos.length; i++) {
        var todo = filteredTodos[i];
        var li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) {
            li.className = 'todo-item completed';
        }
        
        li.innerHTML = 
            '<label class="todo-checkbox">' +
                '<input type="checkbox" ' + (todo.completed ? 'checked' : '') + ' data-id="' + todo.id + '">' +
                '<span class="checkmark"></span>' +
            '</label>' +
            '<div class="todo-content">' +
                '<p class="todo-text">' + todo.text + '</p>' +
                '<span class="todo-date">📅 ' + todo.date + '</span>' +
            '</div>' +
            '<button class="btn-delete" data-id="' + todo.id + '">🗑️</button>';
        
        todoList.appendChild(li);
    }
    
    // tambah event listener ke checkbox
    var checkboxes = document.querySelectorAll('.todo-checkbox input');
    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].addEventListener('change', function() {
            var id = Number(this.getAttribute('data-id'));
            toggleTodo(id);
        });
    }
    
    // tambah event listener ke tombol hapus
    var deleteButtons = document.querySelectorAll('.btn-delete');
    for (var i = 0; i < deleteButtons.length; i++) {
        deleteButtons[i].addEventListener('click', function() {
            var id = Number(this.getAttribute('data-id'));
            deleteTodo(id);
        });
    }
}

// update jumlah
function updateCounts() {
    var all = todos.length;
    var pending = 0;
    var completed = 0;
    
    for (var i = 0; i < todos.length; i++) {
        if (todos[i].completed) {
            completed++;
        } else {
            pending++;
        }
    }
    
    allCount.textContent = all;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}

// submit form
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var task = todoInput.value.trim();
    var date = dateInput.value;
    
    // reset error
    taskError.textContent = '';
    dateError.textContent = '';
    todoInput.classList.remove('error');
    dateInput.classList.remove('error');
    
    // validasi
    var valid = true;
    
    if (task === '') {
        taskError.textContent = 'Masukkan nama tugas';
        todoInput.classList.add('error');
        valid = false;
    }
    
    if (date === '') {
        dateError.textContent = 'Pilih tanggal';
        dateInput.classList.add('error');
        valid = false;
    }
    
    if (!valid) {
        return;
    }
    
    // tambah tugas
    addTodo(task, date);
    
    // kosongkan form
    todoInput.value = '';
    dateInput.value = '';
});

// tombol filter
for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function() {
        // hapus active dari semua
        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove('active');
        }
        // tambah active ke yang diklik
        this.classList.add('active');
        currentFilter = this.getAttribute('data-filter');
        renderTodos();
    });
}

// mulai
renderTodos();
updateCounts();
