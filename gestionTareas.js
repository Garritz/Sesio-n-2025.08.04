// Gestión de tareas
// 1. Definición de variables
let idTarea = 1;
const tareas = [];

// 2. Arrow function para recibir tareas y almacenarlas en un array
// 3. Argegar un parámetro false por defecto para el estado de la tarea
const agregarTarea = (nombre, completada = false) => {
    const tarea = {
        id: idTarea++,
        nombre: nombre,
        completada
    };
    tareas.push(tarea);
    return tareas;
};

// Agregar tareas
agregarTarea("estudiar");
agregarTarea("preparar la mochila");
agregarTarea("cargar el teléfono");

// 4. interpolación de strings para mostrar nombre y estado de cada tarea en la consola
tareas.forEach((tarea, index) => {
    console.log(`La tarea ${tarea.nombre} está ${tarea.completada ? "Completada" : "incompleta"}`);
});

// 5. Destructuring
tareas.forEach(({id, nombre, completada}, index) => {
    console.log(`Tarea ${index + 1}:`);
    console.log(`ID: ${id}`);
    console.log(`Nombre: ${nombre}`);
    console.log(`Estado: ${completada ? "Completada" : "Incompleta"}`);
    console.log("-------------------");
});

// 6 Spread y Rest, sin alterar el array original
