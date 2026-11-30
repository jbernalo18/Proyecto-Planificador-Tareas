import { register } from "./api.js";

const formularioRegistro = document.getElementById("form-registro");
const campoNombre = document.getElementById("campo-nombre-registro");
const campoCorreo = document.getElementById("campo-correo-registro");
const campoContrasenia = document.getElementById("campo-contrasenia-registro");
const campoConfirmar = document.getElementById("campo-confirmar-registro");
const errorRegistro = document.getElementById("error-registro");

function mostrarError(texto) {
    errorRegistro.textContent = texto;
    errorRegistro.classList.add("text-danger");
}

formularioRegistro.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorRegistro.textContent = "";

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const contrasenia = campoContrasenia.value;
    const confirmar = campoConfirmar.value;

    if (nombre === "" || correo === "" || contrasenia === "") {
        mostrarError("⚠ Completa todos los campos");
        return;
    }
    if (contrasenia !== confirmar) {
        mostrarError("⚠ Las contraseñas no coinciden");
        return;
    }

    try {
        await register(nombre, correo, contrasenia);
        window.location.href = "./login.html";
    } catch (error) {
        if (error.message.includes("409")) {
            mostrarError("⚠ Este correo ya está registrado");
        } else {
            mostrarError("⚠ No se pudo crear la cuenta");
        }
    }
});