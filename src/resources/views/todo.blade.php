<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Todo App</title>
    @vite(['resources/css/todo.css', 'resources/js/todo.js'])
</head>
<body>
    <div class="container">
        <header>
            <h1>Todo List</h1>
            <div class="progress-container">
                <div class="progress-bar" id="progressBar"></div>
            </div>
            <p id="progressText">0% Complete</p>
        </header>

        <form id="todoForm">
            <input type="text" id="todoInput" placeholder="新しいタスクを入力..." required>
            <button type="submit">追加</button>
        </form>

        <div class="filters">
            <button class="filter-btn active" data-filter="all">すべて</button>
            <button class="filter-btn" data-filter="active">未完了</button>
            <button class="filter-btn" data-filter="completed">完了済み</button>
        </div>

        <ul id="todoList"></ul>

        <div class="stats">
            <span id="itemCount">0 items left</span>
            <button id="clearCompleted">完了済みを削除</button>
        </div>
    </div>
</body>
</html>
