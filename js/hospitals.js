let pacientes = [
  {
    nombre: "Juan Pérez",
    sangre: "O+",
    organo: null,
    estado: "critico",
    hospital: "Hospital Córdoba",
    coords: [-31.4135, -64.1811],
    distancia: "2.3 km",
    tiempo: "Hace 2 horas",
    donaciones: 2,
    necesarias: 5,
    detalle: "Paciente con hemorragia interna. Necesita sangre urgente.",
  },
  {
    nombre: "Ana Gómez",
    sangre: "A-",
    organo: "Riñón",
    estado: "estable",
    hospital: "Hospital Privado",
    coords: [-31.4201, -64.1885],
    distancia: "4.1 km",
    tiempo: "Hace 5 horas",
    donaciones: 1,
    necesarias: 3,
    detalle: "Paciente en lista de espera para trasplante.",
  },
];

let mostrandoCriticos = false;

function render() {
  let cont = document.getElementById("pacientes");
  cont.innerHTML = "";

  let lista = mostrandoCriticos
    ? pacientes.filter((p) => p.estado === "critico")
    : pacientes;

  lista.forEach((p, i) => {
    let clase = p.estado === "critico" ? "critico" : "estable";
    let progreso = (p.donaciones / p.necesarias) * 100;

    let card = document.createElement("div");
    card.className = `card ${clase}`;

    card.innerHTML = `
      <h3>${p.nombre}</h3>
      <p>🩸 ${p.sangre}</p>
      ${p.organo ? `<p>🫀 Necesita: ${p.organo}</p>` : ""}
      <p>${p.estado === "critico" ? "🔴 Crítico" : "🟢 Estable"}</p>
      <p>🏥 ${p.hospital}</p>
      <p>📏 ${p.distancia}</p>
      <p>⏱️ ${p.tiempo}</p>

      <div class="barra">
        <div class="progreso" style="width:${progreso}%"></div>
      </div>
      <small>${p.donaciones}/${p.necesarias} donaciones</small>

      <br><br>

      <button onclick="disponible('${p.nombre}')">❤️ Estoy disponible</button>

      <a href="https://www.google.com/maps?q=${p.coords}" target="_blank">
        <button>📍 Ir</button>
      </a>

      <button onclick="verMas(${i})">Ver más</button>

      <div id="extra-${i}" style="display:none">
        <p>${p.detalle}</p>
      </div>
    `;

    cont.appendChild(card);
  });
}

function filtrarCriticos() {
  mostrandoCriticos = true;
  render();
}

function mostrarTodos() {
  mostrandoCriticos = false;
  render();
}

function verMas(i) {
  let div = document.getElementById(`extra-${i}`);
  div.style.display = div.style.display === "none" ? "block" : "none";
}

function disponible(nombre) {
  alert("Gracias por ayudar a " + nombre + " ❤️");
}

function notificar() {
  let critico = pacientes.find((p) => p.estado === "critico");
  if (!critico) return;

  let div = document.createElement("div");
  div.className = "noti";
  div.innerText = `🚑 Urgente: ${critico.nombre} necesita ayuda`;

  document.getElementById("notificaciones").appendChild(div);

  setTimeout(() => div.remove(), 5000);
}

setInterval(notificar, 30000);

render();
