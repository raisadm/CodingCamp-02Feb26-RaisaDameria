// script daftar tugas

// ambil elemen
var form = document.getElementById('todo-form');
var todoInput = document.getElementById('todo-input');
var dateInput = document.getElementById('date-input');
var taskError = document.getElementById('task-error');
var dateError = document.getElementById('date-error');
var todoList = document.getElementById('todo-list');
var emptyState = document.getElementById('empty-state');
var filterSelect = document.getElementById('filter-select');
var filterMonth = document.getElementById('filter-month');

// simpan tugas di array
var todos = [];
var currentFilter = 'all';
var currentMonth = '';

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
}

// tandai selesai
function toggleTodo(id) {
    for (var i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].completed = !todos[i].completed;
        }
    }
    renderTodos();
}

// tampilkan tugas
function renderTodos() {
    todoList.innerHTML = '';
    
    var filteredTodos = [];
    for (var i = 0; i < todos.length; i++) {
        var todo = todos[i];
        var statusMatch = false;
        var monthMatch = false;
        
        // cek status filter
        if (currentFilter === 'all') {
            statusMatch = true;
        } else if (currentFilter === 'pending' && !todo.completed) {
            statusMatch = true;
        } else if (currentFilter === 'completed' && todo.completed) {
            statusMatch = true;
        }
        
        // cek bulan filter
        if (currentMonth === '') {
            monthMatch = true;
        } else {
            // ambil bulan-tahun dari tanggal tugas (format: YYYY-MM)
            var todoMonth = todo.date.substring(0, 7);
            if (todoMonth === currentMonth) {
                monthMatch = true;
            }
        }
        
        // masukkan jika cocok
        if (statusMatch && monthMatch) {
            filteredTodos.push(todo);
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

// dropdown filter status
filterSelect.addEventListener('change', function() {
    currentFilter = this.value;
    renderTodos();
});

// filter bulan
filterMonth.addEventListener('change', function() {
    currentMonth = this.value;
    renderTodos();
});

// mulai
renderTodos();
