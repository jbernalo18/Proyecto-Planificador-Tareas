const url_api = "http://localhost:8080/api/ladora";
const estadoAServidor={
    "POR HACER": "POR_HACER",
    "EN PROCESO": "EN_PROCESO",
    "REVISIÓN": "REVISION",
    "HECHO": "HECHO"


};
const estadoAFront={
    "POR_HACER": "POR HACER",
    "EN_PROCESO": "EN PROCESO",
    "REVISION": "REVISIÓN",
    "HECHO": "HECHO"


};


function tareaAServidor(tarea, proyectoId) {
    return {
        nombre: tarea.nombre,
        descripcion: tarea.descripcion,
        estado: estadoAServidor[tarea.estado],
        asignadoA: tarea.asignadoA,
        fechaLimite: tarea.fechaDeEntrega,
        prioridad: tarea.prioridad.toUpperCase(),
        etiquetas: tarea.etiquetas,
        proyectoId: proyectoId
    };
}

function tareaAFront(tarea) {
    return {
        id: tarea.id,
        nombre: tarea.nombre,
        descripcion: tarea.descripcion,
        estado: estadoAFront[tarea.estado],
        asignadoA: tarea.asignadoA,
        fechaDeEntrega: tarea.fechaLimite,
        prioridad: tarea.prioridad.toLowerCase(),
        proyectoId: tarea.proyectoId,
        etiquetas: tarea.etiquetas
    };
}

/**funcion reusar*/
async function readReponse(response) {
    if(!response.ok){
        throw new Error(`Error ${response.status} al llamar al servidor`);
    }
    if (response.status===204) {
        return true;
    }
    return await response.json();
}
/*proyecto*/
export async function getAllProyectos(){
    const response=await fetch(`${url_api}/proyectos`);
    return await readReponse(response);

}

export async function saveProyecto(proyecto) {
    const response = await fetch(`${url_api}/proyectos`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(proyecto)
    });
    return await readReponse(response);
}

export async function deleteProyecto(id){
    const response = await fetch(`${url_api}/proyectos/${id}`, {
        method:"DELETE"
    });
    return await readReponse(response);
}

export async function getProyectosById(id) {
    const response = await fetch(`${url_api}/proyectos/${id}`)
    return await readReponse(response);
}

export async function updateProyecto(id, proyecto) {
    const response = await fetch(`${url_api}/proyectos/${id}`, {
        method:"PUT",
        headers:{ "Content-Type": "application/json" },
        body:JSON.stringify(proyecto)
    });
    return await readReponse(response);
}

export async function findProyectosByNombre(nombre) {
    const response = await fetch(`${url_api}/proyectos/buscar?nombre=${encodeURIComponent(nombre)}`);
    return await readReponse(response);
}

/*tarea*/
export async function getAllTareas(){
    const response =await fetch(`${url_api}/tareas`);
    const tareas=  await readReponse(response);
    return tareas.map(tareaAFront);
}

export async function saveTarea(tarea, proyectoId){
    const response = await fetch(`${url_api}/tareas`,{
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify(tareaAServidor(tarea, proyectoId))
    });
    const tareaGuardada=  await readReponse(response);
    return tareaAFront(tareaGuardada);
}

export async function updateTarea(id,tarea, proyectoId){
        const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(tareaAServidor(tarea, proyectoId))
    });
    const tareaGuardada=  await readReponse(response);
    return tareaAFront(tareaGuardada);
}

export async function deleteTarea(id){
    const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"DELETE"
    });
    return await readReponse(response)
}
export async function findTareasByNombre(nombre){
    const response= await fetch(`${url_api}/tareas/buscar?nombre=${encodeURIComponent(nombre)}`);
    return await readReponse(response);
}

export async function getTareasById(id){
    const response = await fetch(`${url_api}/tareas/${id}`)
    const tarea=  await readReponse(response)
    return tareaAFront(tarea);
}
/*usuario*/
export async function getAllUsuarios(){
    const response = await fetch(`${url_api}/usuarios`);
    return await readReponse(response);

}

export async function getUsuarioById(id){
    const response = await fetch(`${url_api}/usuarios/${id}`)
    return await readReponse(response);
}

export async function saveUsuario(usuario){
    const response = await fetch(`${url_api}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    });
    return await readReponse(response);
}

export async function updateUsuario(id, usuario){
    const response = await fetch(`${url_api}/usuarios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    });
    return await readReponse(response);
}

export async function deleteUsuario(id){
    const response = await fetch(`${url_api}/usuarios/${id}`, {
        method: "DELETE"
    });
    return await readReponse(response)

}

export async function getUsuarioByCorreo(correo){
    const response = await fetch(`${url_api}/usuarios/buscar?correo=${encodeURIComponent(correo)}`);
    return await readReponse(response);
}
