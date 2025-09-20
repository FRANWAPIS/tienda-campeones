document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContacto");

  form.addEventListener("submit", function(event) {
    let valido = true;

    // Nombre
    const nombre = document.getElementById("nombre");
    const errorNombre = document.getElementById("errorNombre");
    if (nombre.value.trim().length < 3) {
      errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
      valido = false;
    } else {
      errorNombre.textContent = "";
    }

    // Email
    const email = document.getElementById("email");
    const errorEmail = document.getElementById("errorEmail");
    const regexEmail = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    if (!regexEmail.test(email.value)) {
      errorEmail.textContent = "Ingrese un correo válido.";
      valido = false;
    } else {
      errorEmail.textContent = "";
    }

    // Mensaje
    const mensaje = document.getElementById("mensaje");
    const errorMensaje = document.getElementById("errorMensaje");
    if (mensaje.value.trim().length < 10) {
      errorMensaje.textContent = "El mensaje debe tener al menos 10 caracteres.";
      valido = false;
    } else {
      errorMensaje.textContent = "";
    }

    if (!valido) event.preventDefault();
  });
});
function suscribirse() {
  const email = document.getElementById("emailSuscripcion").value;
  if (email.trim() === "") {
    alert("Por favor ingrese un correo Gmail válido.");
  } else if (!email.endsWith("@gmail.com")) {
    alert("Solo se permiten correos de Gmail.");
  } else {
    alert("¡Gracias por suscribirte con " + email + "! 😊");
  }
}





document.getElementById("formLogin").addEventListener("submit", function(event) {
  event.preventDefault();

  const correo = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value.trim();
  const nombre = document.getElementById("nombre").value.trim();

  // Validar correo (igual que antes)
  const dominiosPermitidos = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];
  let correoValido = dominiosPermitidos.some(dominio => correo.endsWith(dominio));

  if (!correo) { alert("El correo es obligatorio."); return; }
  if (!correoValido) { alert("Correo no permitido."); return; }
  if (!password || password.length < 4 || password.length > 10) {
    alert("Contraseña inválida."); return;
  }
  if (!nombre) { alert("El nombre es obligatorio."); return; }

  // Guardamos el nombre en localStorage
  localStorage.setItem("usuarioNombre", nombre);

  // Redirigir a home
  window.location.href = "home.html";
});
