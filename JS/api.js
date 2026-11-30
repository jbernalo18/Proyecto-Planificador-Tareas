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
    return await readReponse(response);
}

export async function saveTarea(tarea){
    const response = await fetch(`${url_api}/tareas`,{
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify(tarea)
    });
    return await readReponse(response);
}

export async function updateTarea(id,tarea){
        const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(tarea)
    });
    return await readReponse(response);
}

export async function deleteTarea(id){
    const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"DELETE"
    });
    return await readReponse(response);
}
export async function findTareasByNombre(nombre){
    const response= await fetch(`${url_api}/tareas/buscar?nombre=${encodeURIComponent(nombre)}`);
    return await readReponse(response);
}

export async function getTareasById(id){
    const response = await fetch(`${url_api}/tareas/${id}`)
    return await readReponse(response);
}
/*usuario*/
export async function getAllUsuarios(){
    const response = await fetch(`${url_api}/usuarios`);
    return await readReponse(response);

}

export async function getUsuarioById(id){
    const response = await fetch(`${url_api}/usuarios/${id}`);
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
    return await readReponse(response);

}

export async function getUsuarioByCorreo(correo){
    const response = await fetch(`${url_api}/usuarios/buscar?correo=${encodeURIComponent(correo)}`);
    return await readReponse(response);
}
