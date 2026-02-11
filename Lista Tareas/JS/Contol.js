let tareas = []; 

const input = document.getElementById('tareaInput');
const boton = document.getElementById('btnCrear');
const contenedor = document.getElementById('contenedorTareas');


function listarTareas() {
    contenedor.innerHTML = ""; 

    tareas.forEach((tarea, indice) => {
        const nuevaTarea = document.createElement('div');
        nuevaTarea.classList.add('tarea-item');

        nuevaTarea.innerHTML = `
            <span>${tarea}</span>
            <div class="iconos">
                <span class="btn-edit" onclick="editarTarea(${indice})">✏️</span>
                <span class="btn-check" onclick="completarTarea(${indice})">✔️</span>
                <span class="btn-del" onclick="eliminarTarea(${indice})">🗑️</span>
            </div>
        `;
        contenedor.appendChild(nuevaTarea);
    });
}

boton.addEventListener('click', () => {
    if (input.value.trim() !== "") {
        tareas.push(input.value); 
        input.value = "";
        listarTareas(); 
    }
});

function eliminarTarea(indice) {
    tareas.splice(indice, 1); 
    listarTareas(); 
}

function editarTarea(indice) {
    const nuevoTexto = prompt("Edita tu tarea:", tareas[indice]);
    
    if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
        tareas[indice] = nuevoTexto; 
        listarTareas(); 
    }
}

function completarTarea(indice) {
    alert("¡Tarea " + tareas[indice] + " completada!");
}