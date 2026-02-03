const API = "http://localhost:3000/task";

async function loadTask() {
    const res = await fetch(API);
    const tasks = await res.json();

    const list = document.getElementById('taskList');
    list.innerHTML = "";

    tasks.forEach(tarea => {
        const li = document.createElement('li');
        li.innerHTML = `${tarea.descripcion} <button onclick="deleteTarea(${tarea.id})">ELIMINAR</button> `;

        list.appendChild(li);
    });

    
};

async function addTareas() {
    const input = document.getElementById('taskInput');
    descripcion = input.value;

    if (!descripcion.trim()) return; // Evita tareas vacías

    await fetch(API, {
        method: 'POST',

        headers: { "Content-Type": 'application/json' },

        body: JSON.stringify({ descripcion })
    });

    input.value = "";
    loadTask();

};

async function deleteTarea(id) {
    await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    loadTask();
}