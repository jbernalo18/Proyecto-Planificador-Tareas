import { login } from "./api.js";

const formularioLogin = document.getElementById("form-login");
const campoCorreo = document.getElementById("campo-correo-login");
const campoContrasenia = document.getElementById("campo-contrasenia-login");
const errorLogin = document.getElementById("error-login");

formularioLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorLogin.textContent = "";

    const correo = campoCorreo.value.trim();
    const contrasenia = campoContrasenia.value;

    if (correo === "" || contrasenia === "") {
        errorLogin.textContent = "⚠ Escribe tu correo y tu contraseña";
        errorLogin.classList.add("text-danger");
        return;
    }

    try {
        await login(correo, contrasenia);
        window.location.href = "../formulario.html";
    } catch (error) {
        errorLogin.classList.add("text-danger");
        if (error.message.includes("401") || error.message.includes("403")) {
            errorLogin.textContent = "⚠ Correo o contraseña incorrectos";
        } else {
            errorLogin.textContent = "⚠ No se pudo conectar con el servidor";
        }
    }
});