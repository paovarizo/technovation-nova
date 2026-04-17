let testimonios = JSON.parse(localStorage.getItem("testimonios")) || [
  {
    nombre: "María",
    texto:
      "Donar sangre fue una experiencia hermosa. Tenía miedo pero después me sentí orgullosa de ayudar a otros.",
    likes: 0,
    comentarios: [],
    foto: null,
  },
];

// MOSTRAR FEED
function mostrarFeed() {
  let feed = document.getElementById("feed");
  feed.innerHTML = "";

  testimonios.forEach((t, i) => {
    let corto = t.texto.slice(0, 100);

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <b>${t.nombre}</b>
      <p id="txt-${i}">${corto}...</p>
      <button onclick="leerMas(${i})">Leer más</button>

      ${t.foto ? `<img src="${t.foto}">` : ""}

      <p class="like" onclick="like(${i})">❤️ ${t.likes}</p>

      <input id="com-${i}" placeholder="Comentar...">
      <button onclick="comentar(${i})">Enviar</button>

      <ul>
        ${t.comentarios.map((c) => `<li>${c}</li>`).join("")}
      </ul>
    `;

    feed.appendChild(card);
  });
}

// LEER MÁS
function leerMas(i) {
  document.getElementById(`txt-${i}`).innerText = testimonios[i].texto;
}

// LIKE
function like(i) {
  testimonios[i].likes++;
  guardar();
}

// COMENTAR
function comentar(i) {
  let input = document.getElementById(`com-${i}`);
  if (input.value) {
    testimonios[i].comentarios.push(input.value);
    input.value = "";
    guardar();
  }
}

// FORM
function toggleForm() {
  document.getElementById("form").classList.toggle("hidden");
}

// AGREGAR TESTIMONIO CON FOTO
function agregarTestimonio() {
  let nombre = document.getElementById("nombre").value;
  let texto = document.getElementById("texto").value;
  let file = document.getElementById("foto").files[0];

  if (!nombre || !texto) return alert("Completar todo");

  let reader = new FileReader();

  reader.onload = function (e) {
    testimonios.push({
      nombre,
      texto,
      likes: 0,
      comentarios: [],
      foto: e.target.result,
    });

    guardar();
  };

  if (file) {
    reader.readAsDataURL(file);
  } else {
    testimonios.push({
      nombre,
      texto,
      likes: 0,
      comentarios: [],
      foto: null,
    });
    guardar();
  }
}

// GUARDAR
function guardar() {
  localStorage.setItem("testimonios", JSON.stringify(testimonios));
  mostrarFeed();
}

// IA MEJORADA
function responderIA() {
  let p = document.getElementById("pregunta").value.toLowerCase();
  let r = "Te recomiendo consultar en un centro de salud.";

  if (p.includes("duele")) r = "No duele, solo una pequeña molestia.";
  else if (p.includes("tiempo")) r = "El proceso tarda entre 10 y 20 minutos.";
  else if (p.includes("vidas"))
    r = "Podés salvar hasta 3 vidas con una donación.";
  else if (p.includes("requisitos"))
    r = "Debés ser mayor de 18 años, pesar más de 50kg y estar sano.";
  else if (p.includes("comer"))
    r = "Sí, es recomendable comer liviano antes de donar.";
  else if (p.includes("edad")) r = "Podés donar a partir de los 18 años.";

  document.getElementById("respuesta").innerText = r;
}

// INIT
mostrarFeed();
