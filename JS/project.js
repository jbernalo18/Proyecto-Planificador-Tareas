import { TaskManager }  from "./taskManager.js";

export class Proyecto{
    constructor(id,nombre,color){
        this.id=id;
        this.nombre=nombre;
        this.color=color
        this.gestorTareas= new TaskManager(nombre);
        this.nombresListas= {
            "POR HACER": "Por hacer",
            "EN PROCESO": "En proceso",
            "REVISIÓN": "En revisión",
            "HECHO": "Hecho"
        };
    }

    renombrarLista(estado, nuevoNombre){
        this.nombresListas[estado]=nuevoNombre;
    }
}