function togglePassword() {
  let input = document.getElementById("password");
  let ojo = document.getElementById("ojo1");

  input.type = input.type === "password" ? "text" : "password";
  ojo.innerText = input.type === "text" ? "👁️" : "🙈";
}

function toggleConfirmar() {
  let input = document.getElementById("confirmar");
  let ojo = document.getElementById("ojo2");

  input.type = input.type === "password" ? "text" : "password";
  ojo.innerText = input.type === "text" ? "👁️" : "🙈";
}

function sugerir() {
  let sugerida = "DonarVida" + Math.floor(Math.random() * 1000);
  document.getElementById("password").value = sugerida;
}

function esEmailValido(email) {
  return email.includes("@") && email.includes(".") && email.length > 5;
}

// mostrar u ocultar padres
function checkEdad() {
  let edad = document.getElementById("edad").value;
  let padresDiv = document.getElementById("padresDiv");

  if (edad !== "" && edad < 18) {
    padresDiv.style.display = "block";
  } else {
    padresDiv.style.display = "none";
    document.getElementById("padres").value = "";
    document.getElementById("errorPadres").innerText = "";
  }
}

// validar todo
function validarTodo() {
  let nombre = document.getElementById("nombre");
  let email = document.getElementById("email");
  let edad = document.getElementById("edad");
  let padres = document.getElementById("padres");
  let password = document.getElementById("password");
  let confirmar = document.getElementById("confirmar");
  let boton = document.querySelector("button[onclick='registrar()']");

  let valido = true;

  // limpiar errores
  document.getElementById("errorNombre").innerText = "";
  document.getElementById("errorEmail").innerText = "";
  document.getElementById("errorEdad").innerText = "";
  document.getElementById("errorPadres").innerText = "";
  document.getElementById("errorPassword").innerText = "";
  document.getElementById("errorConfirmar").innerText = "";

  // reset bordes
  [nombre, email, edad, password, confirmar].forEach(
    (i) => (i.style.border = "1px solid #ccc"),
  );
  if (padres) padres.style.border = "1px solid #ccc";

  // nombre
  if (nombre.value === "") {
    document.getElementById("errorNombre").innerText = "Completá este campo";
    nombre.style.border = "2px solid red";
    valido = false;
  }

  // email
  if (!esEmailValido(email.value)) {
    document.getElementById("errorEmail").innerText = "Email no válido";
    email.style.border = "2px solid red";
    valido = false;
  }

  // edad
  if (edad.value === "" || edad.value <= 0) {
    document.getElementById("errorEdad").innerText = "Edad no válida";
    edad.style.border = "2px solid red";
    valido = false;
  }

  // padres si es menor
  if (edad.value !== "" && edad.value < 18) {
    if (padres.value === "") {
      document.getElementById("errorPadres").innerText =
        "Requerido para menores";
      padres.style.border = "2px solid red";
      valido = false;
    }
  }

  // contraseña
  if (password.value === "") {
    document.getElementById("errorPassword").innerText =
      "Ingresá una contraseña";
    password.style.border = "2px solid red";
    valido = false;
  }

  // confirmar
  if (confirmar.value === "" || confirmar.value !== password.value) {
    document.getElementById("errorConfirmar").innerText = "No coinciden";
    confirmar.style.border = "2px solid red";
    valido = false;
  }

  boton.disabled = !valido;
  boton.style.opacity = valido ? "1" : "0.5";

  return valido;
}

// eventos
document.getElementById("nombre").addEventListener("input", validarTodo);
document.getElementById("email").addEventListener("input", validarTodo);
document.getElementById("edad").addEventListener("input", () => {
  checkEdad();
  validarTodo();
});
document.getElementById("password").addEventListener("input", validarTodo);
document.getElementById("confirmar").addEventListener("input", validarTodo);
document.getElementById("padres").addEventListener("input", validarTodo);

function registrar() {
  let valido = validarTodo();
  document.getElementById("mensaje").innerText = "";

  if (!valido) return;

  let email = document.getElementById("email").value;
  let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

  if (usuarios.find((u) => u.email === email)) {
    document.getElementById("errorEmail").innerText = "Este email ya está registrado";
    document.getElementById("email").style.border = "2px solid red";
    return;
  }

  usuarios.push({
    nombre: document.getElementById("nombre").value,
    email: email,
    edad: document.getElementById("edad").value,
    padres: document.getElementById("padres").value,
    password: document.getElementById("password").value,
    formCompletado: false,
  });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("sesion", email);
  window.location.href = "form.html";
}
