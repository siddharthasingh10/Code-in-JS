document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));

    if (storedTasks) {
        tasks.push(...storedTasks); // spread operator adds all tasks
    }

    updateTaskList();
    updateStats();
});




const tasks = [];
const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ✅ Add new task
const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText) {
        tasks.push({ text: taskText, completed: false });
    }
    updateTaskList();
    taskInput.value = '';
    updateStats();
    saveTasks();
}

// ✅ Toggle complete
const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList(); 
    updateStats();
    saveTasks();
}

// ✅ Delete task
const deleteTask = (index) => {
    tasks.splice(index, 1); // remove from array
    updateTaskList();
    updateStats();
    saveTasks();
}

// ✅ Rename task
const editTask = (index) => {
    const newText = prompt("Rename task:", tasks[index].text);
    if (newText && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        updateTaskList();
        updateStats();
        saveTasks();
    }
}

const updateStats=async()=>{
    const totalTasks=tasks.length;
    const completedTasks=tasks.filter(task=>task.completed).length;
    const statsElement =document.getElementById('numbers');
    const progress=(completedTasks/totalTasks)*100;
    progressBar= document.getElementById('progress');
    progressBar.style.width=`${progress}%`;
    statsElement.textContent=`${completedTasks} of ${totalTasks} tasks completed`;



}

const updateTaskList = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? "completed" : ""}">
                <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <i class="fa-solid fa-pen-to-square" onclick="editTask(${index})">rename</i>
                <i class="fa-solid fa-trash-can" onclick="deleteTask(${index})">delete</i>
            </div>
        </div>
        `;

        // ✅ attach listener to that checkbox only
        const checkbox = li.querySelector(".checkbox");
        checkbox.addEventListener("change", () => toggleTaskComplete(index));

        taskList.appendChild(li);
    })
}

// ✅ Add new task button
document.getElementById('newTask').addEventListener("click", function (e) {
    e.preventDefault();
    addTask();
});
