function guardar() {
  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;
  let edad = document.getElementById("edad").value;
  let sangre = document.getElementById("sangre").value;
  let donante = document.getElementById("donante").value;
  let permiso = document.getElementById("permiso").checked;

  let valido = true;

  document.getElementById("errorNombre").innerText = "";
  document.getElementById("errorEmail").innerText = "";
  document.getElementById("errorEdad").innerText = "";
  document.getElementById("errorSangre").innerText = "";
  document.getElementById("errorDonante").innerText = "";
  document.getElementById("errorPermiso").innerText = "";

  if (nombre === "") {
    document.getElementById("errorNombre").innerText = "Este campo es obligatorio";
    valido = false;
  }

  if (email === "") {
    document.getElementById("errorEmail").innerText = "Este campo es obligatorio";
    valido = false;
  }

  if (edad === "") {
    document.getElementById("errorEdad").innerText = "Este campo es obligatorio";
    valido = false;
  }

  if (sangre === "") {
    document.getElementById("errorSangre").innerText = "Este campo es obligatorio";
    valido = false;
  }

  if (donante === "") {
    document.getElementById("errorDonante").innerText = "Este campo es obligatorio";
    valido = false;
  }

  if (edad !== "" && edad < 18) {
    document.getElementById("permisoPadres").style.display = "block";

    if (!permiso) {
      document.getElementById("errorPermiso").innerText = "Necesitás autorización de tus padres";
      valido = false;
    }
  } else {
    document.getElementById("permisoPadres").style.display = "none";
  }

  if (valido) {
    document.getElementById("mensaje").innerText =
      "Gracias " + nombre + " por registrarte como donante 💖";
  }
}
