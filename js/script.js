const formu = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskdate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");


function actualizarEstadoVacio() {
    const items = taskList.querySelectorAll("li");
    const mensajeVacio = taskList.querySelector(".empty-state");

    if (items.length === 0 && !mensajeVacio) {
        const liVacio = document.createElement("li");
        liVacio.className = "empty-state";
        liVacio.innerHTML = `
            <span class="material-symbols-outlined">inbox</span>
            <p>No hay tareas pendientes</p>
        `;
        taskList.appendChild(liVacio);
    } 
    else if (items.length > 0 && mensajeVacio) {
        mensajeVacio.remove();
    }
}

formu.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const taskText = taskInput.value;
    const taskDate = taskdate.value;

    if (taskText.trim() === "" || taskDate === "") {
        alert("Por favor, complete ambos campos.");
        return;
    }

    const mensajeVacio = taskList.querySelector(".empty-state");
    if (mensajeVacio) {
        mensajeVacio.remove();
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">${taskText}</span>
        <span class="task-date">${taskDate}</span>
        <button class="editar-btn">
            <span class="material-symbols-outlined">edit_note</span>
        </button>
        <button class="delete-btn">
            <span class="material-symbols-outlined">delete_sweep</span>
        </button>
    `;
    taskList.appendChild(li);
    cookies();
    
    taskInput.value = "";
    taskdate.value = "";
});

taskList.addEventListener("click", function (evento) {
    const elemento = evento.target;

    if (
        elemento.classList.contains("delete-btn") ||
        elemento.closest(".delete-btn")
    ) {
        const confirmacion = confirm(
            "¿Estás seguro de que deseas eliminar esta tarea?",
        );

        if (confirmacion) {
            const li = elemento.closest("li");
            taskList.removeChild(li);
            actualizarEstadoVacio();
            cookies();
        }
    }

    if (
        elemento.classList.contains("editar-btn") ||
        elemento.closest(".editar-btn")
    ) {
        const li = elemento.closest("li");
        const spanText = li.querySelector(".task-text");

        const newText = prompt("Editar tarea:", spanText.textContent);
        if (newText !== null && newText.trim() !== "") {
            spanText.textContent = newText;
            cookies();
        }
    }
});

taskList.addEventListener("change", function (evento) {
    if (evento.target.classList.contains("task-checkbox")) {
        const li = evento.target.closest("li");
        const spanText = li.querySelector(".task-text");

        if (evento.target.checked) {
            spanText.style.textDecoration = "line-through";
            spanText.style.color = "gray";
        } else {
            spanText.style.textDecoration = "none";
            spanText.style.color = "inherit";
        }
        cookies();
    }
});

function cookies() {
    const tarea = [];
    const item = taskList.querySelectorAll("li:not(.empty-state)");
    item.forEach((li) => {
        const taskText = li.querySelector(".task-text").textContent;
        const taskDate = li.querySelector(".task-date").textContent;
        const isChecked = li.querySelector(".task-checkbox").checked;

        tarea.push({ taskText, taskDate, isChecked });
    });

    document.cookie = `tareas=${JSON.stringify(tarea)}; path=/; max-age=31536000`;
}

function cargarcookies() {
    const nombreCookie = "tareas=";
    const cookiesDecode = decodeURIComponent(document.cookie);
    const listaCookies = cookiesDecode.split(";");
    let stringTareas = "";

    for (let i = 0; i < listaCookies.length; i++) {
        let cookie = listaCookies[i].trim();
        if (cookie.indexOf(nombreCookie) === 0) {
            stringTareas = cookie.substring(nombreCookie.length, cookie.length);
            break;
        }
    }

    if (stringTareas !== "") {
        const tareas = JSON.parse(stringTareas);
        tareas.forEach((tarea) => {
            const li = document.createElement("li");
            li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${tarea.isChecked ? "checked" : ""}>
            <span class="task-text" style="${tarea.isChecked ? "text-decoration: line-through; color: #888;" : ""}">${tarea.taskText}</span>
            <span class="task-date">${tarea.taskDate}</span>
            <button class="editar-btn"><span class="material-symbols-outlined">edit_note</span></button>
            <button class="delete-btn"><span class="material-symbols-outlined">delete_sweep</span></button>
            `;
            taskList.appendChild(li);
        });
    }
    actualizarEstadoVacio();
}

document.addEventListener("DOMContentLoaded", cargarcookies);