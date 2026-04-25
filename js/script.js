// --- DATA INITIALIZATION ---
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let links = JSON.parse(localStorage.getItem('links')) || [];
let userName = localStorage.getItem('userName') || 'Bintang';
let timerSeconds = parseInt(localStorage.getItem('pomodoroTime')) || 25 * 60; 
let timeLeft = timerSeconds;
let timerInterval;

// --- CHALLENGE: DARK MODE ---
function toggleDarkMode() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}
// Load theme on start
if(localStorage.getItem('theme') === 'light') document.body.classList.add('light-theme');

// --- CHALLENGE: CUSTOM NAME & CLOCK ---
function updateGreeting() {
    const now = new Date();
    const hours = now.getHours();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    let greet = "Good night";
    if (hours >= 5 && hours < 12) greet = "Good morning";
    else if (hours >= 12 && hours < 18) greet = "Good afternoon";
    else if (hours >= 18 && hours < 22) greet = "Good evening";

    document.getElementById('greeting-message').innerHTML = `${greet}, <span id="name-display" style="text-decoration:underline; cursor:pointer">${userName}</span>`;
    document.getElementById('greeting-time').innerText = timeStr;
    document.getElementById('greeting-date').innerText = now.toDateString();

    // Event listener untuk ganti nama
    document.getElementById('name-display').onclick = () => {
        const name = prompt("Siapa namamu?", userName);
        if (name) { userName = name; localStorage.setItem('userName', name); updateGreeting(); }
    };
}
setInterval(updateGreeting, 1000); updateGreeting();

// --- CHALLENGE: CHANGE POMODORO TIME ---
function changePomodoro() {
    const mins = prompt("Masukkan waktu fokus (menit):", "25");
    if (mins && !isNaN(mins)) {
        timerSeconds = mins * 60;
        timeLeft = timerSeconds;
        localStorage.setItem('pomodoroTime', timerSeconds);
        document.getElementById('timer-display').innerText = `${mins.padStart(2, '0')}:00`;
    }
}

const timerDisplay = document.getElementById('timer-display');
function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            const m = Math.floor(timeLeft / 60);
            const s = timeLeft % 60;
            timerDisplay.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        } else {
            clearInterval(timerInterval); alert("Time's up!");
        }
    }, 1000);
}
document.getElementById('timer-start').onclick = startTimer;
document.getElementById('timer-stop').onclick = () => { clearInterval(timerInterval); timerInterval = null; };
document.getElementById('timer-reset').onclick = () => { 
    clearInterval(timerInterval); timerInterval = null; 
    timeLeft = timerSeconds; 
    const m = Math.floor(timerSeconds/60);
    timerDisplay.innerText = `${m.toString().padStart(2, '0')}:00`; 
};

// --- TO-DO LIST (With Prevent Duplicate & Sort) ---
function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';
    tasks.forEach((task, i) => {
        const li = document.createElement('li');
        li.className = `todo__item ${task.done ? 'todo__item--completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTodo(${i})">
            <span class="todo__text">${task.text}</span>
            <button class="btn btn--icon" onclick="deleteTodo(${i})">Delete</button>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

let isSorted = false;
let originalTasks = []; // Untuk menyimpan urutan asli

window.sortTasks = () => {
    if (!isSorted) {
        // Simpan urutan asli sebelum di-sort
        originalTasks = [...tasks]; 
        tasks.sort((a, b) => a.text.localeCompare(b.text));
        isSorted = true;
        alert("Urutan: A-Z");
    } else {
        // Balikin ke urutan asli
        tasks = [...originalTasks];
        isSorted = false;
        alert("Urutan: Default");
    }
    renderTodos();
};

document.getElementById('todo-form').onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('todo-input');
    const val = input.value.trim();
    if (!val) return;
    
    // CHALLENGE: PREVENT DUPLICATE
    if (tasks.some(t => t.text.toLowerCase() === val.toLowerCase())) {
        alert("Tugas sudah ada dalam list!");
        return;
    }
    
    tasks.push({ text: val, done: false });
    input.value = '';
    renderTodos();
};

window.toggleTodo = (i) => { tasks[i].done = !tasks[i].done; renderTodos(); };
window.deleteTodo = (i) => { tasks.splice(i, 1); renderTodos(); };
renderTodos();

// --- QUICK LINKS ---
function renderLinks() {
    const list = document.getElementById('links-list');
    list.innerHTML = '';
    links.forEach((l, i) => {
        list.innerHTML += `<div class="links__item">
            <a href="${l.url}" target="_blank" class="links__anchor">${l.label}</a>
            <button class="btn btn--icon" onclick="deleteLink(${i})">x</button>
        </div>`;
    });
    localStorage.setItem('links', JSON.stringify(links));
}
document.getElementById('links-form').onsubmit = (e) => {
    e.preventDefault();
    const label = document.getElementById('link-label-input').value;
    const url = document.getElementById('link-url-input').value;
    if(label && url) { links.push({label, url}); renderLinks(); e.target.reset(); }
};
window.deleteLink = (i) => { links.splice(i, 1); renderLinks(); };
renderLinks();