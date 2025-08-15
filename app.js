// app.js

import { Tarea, TareaImportante } from './tareas.js';

// Variables
let nombreTarea = '';
const tareasMap = new Map();
const tareasCompletadas = new Set();
let idGlobal = 1;

// Array de tareas
let listaTareas = [];

// Función para agregar tarea usando arrow function, parámetro por defecto y operador spread
const agregarTarea = (nombre, estado = false, prioridad = null) => {
  const tarea = prioridad 
    ? new TareaImportante(nombre, estado, idGlobal++, prioridad) 
    : new Tarea(nombre, estado, idGlobal++);
  
  listaTareas = [...listaTareas, tarea]; // operador spread
  tareasMap.set(tarea.id, tarea);

  if (tarea.estado) tareasCompletadas.add(tarea.id);
};

// Función para mostrar tareas usando interpolación de strings y destructuring
const mostrarTareas = () => {
  console.log('\nLista de Tareas:');
  listaTareas.forEach((tarea, index) => {
    const { nombre, estado, id } = tarea; // destructuring
    console.log(`${index + 1}. ${nombre} - ${estado ? 'Completada' : 'Pendiente'} (ID: ${id})`);
  });
};

// Función para eliminar tareas usando operador rest
const eliminarTarea = (...indices) => {
  listaTareas = listaTareas.filter((_, index) => !indices.includes(index));
};

// Generador para iterar sobre tareas
function* generadorTareas() {
  for (let i = 0; i < listaTareas.length; i++) {
    yield { index: i, tarea: listaTareas[i] };
  }
}

// Función asíncrona simulando cargar tareas desde un servidor
const cargarTareasAsync = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { nombre: 'Comprar leche', estado: false },
        { nombre: 'Estudiar JS', estado: true }
      ]);
    }, 1000);
  });
};

// Uso de la función async
const iniciarApp = async () => {
  const tareasServidor = await cargarTareasAsync();
  tareasServidor.forEach(t => agregarTarea(t.nombre, t.estado));
  mostrarTareas();
};

iniciarApp();

// Ejemplos de agregar y eliminar tareas manualmente
agregarTarea('Lavar ropa', false);
agregarTarea('Preparar proyecto', true, 'alta');
mostrarTareas();
eliminarTarea(1); // elimina la segunda tarea
mostrarTareas();

// Iterador usando generador
for (let item of generadorTareas()) {
  console.log(`Iterador - Index: ${item.index}, Nombre: ${item.tarea.nombre}`);
}
