const url_api ="https://ladora-api-jb-dev-b71d0.containers.snapdeploy.app/api/ladora";
const url_auth ="https://ladora-api-jb-dev-b71d0.containers.snapdeploy.app/api/auth";

function obtenerHeadersAuth(){
    const token = localStorage.getItem("token");
    if (!token){
        throw new Error("No hay una sesión iniciada.");
    }
    return {"Authorization": `Bearer ${token}`};
}

function obtenerHeaders(){
    return {"Content-Type": "application/json",...obtenerHeadersAuth()};
}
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
    const response=await fetch(`${url_api}/proyectos`,{
        method:"GET",
        headers: obtenerHeadersAuth()
    });

    return await readReponse(response);

}

export async function saveProyecto(proyecto) {
    const response = await fetch(`${url_api}/proyectos`, {
        method:"POST",
        headers: obtenerHeaders(),
        body:JSON.stringify(proyecto)
    });
    return await readReponse(response);
}

export async function deleteProyecto(id){
    const response = await fetch(`${url_api}/proyectos/${id}`, {
        method:"DELETE",
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response);
}

export async function getProyectosById(id) {
    const response = await fetch(`${url_api}/proyectos/${id}`,{
        headers: obtenerHeadersAuth()
    })
    return await readReponse(response);
}

export async function updateProyecto(id, proyecto) {
    const response = await fetch(`${url_api}/proyectos/${id}`, {
        method:"PUT",
        headers: obtenerHeaders(),
        body:JSON.stringify(proyecto)
    });
    return await readReponse(response);
}

export async function findProyectosByNombre(nombre) {
    const response = await fetch(`${url_api}/proyectos/buscar?nombre=${encodeURIComponent(nombre)}`,{
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response);
}

/*tarea*/
export async function getAllTareas(){
    const response =await fetch(`${url_api}/tareas`,{
        headers: obtenerHeadersAuth()
    });
    const tareas=  await readReponse(response);
    return tareas.map(tareaAFront);
}

export async function saveTarea(tarea, proyectoId){
    const response = await fetch(`${url_api}/tareas`,{
        method:"POST",
        headers: obtenerHeaders(),
        body:JSON.stringify(tareaAServidor(tarea, proyectoId))
    });
    const tareaGuardada=  await readReponse(response);
    return tareaAFront(tareaGuardada);
}

export async function updateTarea(id,tarea, proyectoId){
        const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"PUT",
        headers: obtenerHeaders(),
        body:JSON.stringify(tareaAServidor(tarea, proyectoId))
    });
    const tareaGuardada=  await readReponse(response);
    return tareaAFront(tareaGuardada);
}

export async function deleteTarea(id){
    const response = await fetch(`${url_api}/tareas/${id}`, {
        method:"DELETE",
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response)
}
export async function findTareasByNombre(nombre){
    const response= await fetch(`${url_api}/tareas/buscar?nombre=${encodeURIComponent(nombre)}`,{
        headers: obtenerHeadersAuth()
    });
    const tareas= await readReponse(response);
    return tareas.map(tareaAFront);
}

export async function getTareasById(id){
    const response = await fetch(`${url_api}/tareas/${id}`,{
        headers: obtenerHeadersAuth()
    })
    const tarea=  await readReponse(response)
    return tareaAFront(tarea);
}
/*usuario*/
export async function getAllUsuarios(){
    const response = await fetch(`${url_api}/usuarios`, {
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response);

}

export async function getUsuarioById(id){
    const response = await fetch(`${url_api}/usuarios/${id}`, {
        headers: obtenerHeadersAuth()
    })
    return await readReponse(response);
}

export async function saveUsuario(usuario){
    const response = await fetch(`${url_api}/usuarios`, {
        method: "POST",
        headers: obtenerHeaders(),
        body: JSON.stringify(usuario)
    });
    return await readReponse(response);
}

export async function updateUsuario(id, usuario){
    const response = await fetch(`${url_api}/usuarios/${id}`, {
        method: "PUT",
        headers: obtenerHeaders(),
        body: JSON.stringify(usuario)
    });
    return await readReponse(response);
}

export async function deleteUsuario(id){
    const response = await fetch(`${url_api}/usuarios/${id}`, {
        method: "DELETE",
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response)

}

export async function getUsuarioByCorreo(correo){
    const response = await fetch(`${url_api}/usuarios/buscar?correo=${encodeURIComponent(correo)}`, {
        headers: obtenerHeadersAuth()
    });
    return await readReponse(response);
}

/*auth*/
export async function login(correo, contrasenia) {
    const response = await fetch(`${url_auth}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasenia })
    });
    const data = await readReponse(response);
    localStorage.setItem("token", data.token);
    return data;
}

export async function register(nombre, correo, contrasenia) {
    const response = await fetch(`${url_auth}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, contrasenia })
    });
    return await readReponse(response);
}