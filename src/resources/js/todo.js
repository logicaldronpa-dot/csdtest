document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const todoList = document.getElementById('todoList');
    const itemCount = document.getElementById('itemCount');
    const clearCompleted = document.getElementById('clearCompleted');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';

    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
        updateStats();
    };

    const updateStats = () => {
        const activeCount = todos.filter(t => !t.completed).length;
        itemCount.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;

        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

        progressBar.style.width = `${percent}%`;
        progressText.textContent = `${percent}% Complete`;
    };

    const render = () => {
        todoList.innerHTML = '';
        
        const filteredTodos = todos.filter(todo => {
            if (currentFilter === 'active') return !todo.completed;
            if (currentFilter === 'completed') return todo.completed;
            return true;
        });

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''}>
                <span>${escapeHtml(todo.text)}</span>
                <button class="delete-btn">削除</button>
            `;

            const checkbox = li.querySelector('input');
            checkbox.addEventListener('change', () => {
                todo.completed = checkbox.checked;
                saveTodos();
                render();
            });

            const deleteBtn = li.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => {
                todos = todos.filter(t => t.id !== todo.id);
                saveTodos();
                render();
            });

            todoList.appendChild(li);
        });
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            todos.push({
                id: Date.now(),
                text,
                completed: false
            });
            todoInput.value = '';
            saveTodos();
            render();
        }
    });

    clearCompleted.addEventListener('click', () => {
        todos = todos.filter(t => !t.completed);
        saveTodos();
        render();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            render();
        });
    });

    // Initial render
    render();
    updateStats();
});
