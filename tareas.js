// tareas.js

// Clase Tarea
export class Tarea {
  constructor(nombre, estado = false, id) {
    this.nombre = nombre;
    this.estado = estado; // false = pendiente, true = completa
    this.id = id;
  }

  mostrarDetalles() {
    console.log(`Tarea: ${this.nombre}, Estado: ${this.estado ? 'Completada' : 'Pendiente'}, ID: ${this.id}`);
  }
}

// Clase TareaImportante que hereda de Tarea
export class TareaImportante extends Tarea {
  constructor(nombre, estado = false, id, prioridad = 'media') {
    super(nombre, estado, id);
    this.prioridad = prioridad;
  }

  mostrarDetalles() {
    console.log(`Tarea: ${this.nombre}, Estado: ${this.estado ? 'Completada' : 'Pendiente'}, ID: ${this.id}, Prioridad: ${this.prioridad}`);
  }
}
