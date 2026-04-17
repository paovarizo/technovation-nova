var map = L.map("map").setView([-31.4167, -64.1833], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

let userLocation = null;
let markers = [];

// Coordenadas MÁS REALES
var hospitales = [
  {
    nombre: "Hospital Córdoba",
    coords: [-31.4135, -64.1811],
    tipo: "publico",
    activo: true,
  },
  {
    nombre: "Hospital Privado",
    coords: [-31.4201, -64.1885],
    tipo: "privado",
    activo: true,
  },
  {
    nombre: "Hospital de Clínicas",
    coords: [-31.4362, -64.1883],
    tipo: "publico",
    activo: false,
  },
];

// Distancia
function calcularDistancia(a, b) {
  const R = 6371;
  let dLat = ((b[0] - a[0]) * Math.PI) / 180;
  let dLon = ((b[1] - a[1]) * Math.PI) / 180;

  let calc =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a[0] * Math.PI) / 180) *
      Math.cos((b[0] * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(calc), Math.sqrt(1 - calc));
}

// Mostrar hospitales
function mostrarHospitales(lista) {
  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  lista.forEach((h) => {
    let color = h.activo ? "green" : "red";
    let distancia = userLocation
      ? calcularDistancia(userLocation, h.coords).toFixed(2)
      : null;

    let marker = L.circleMarker(h.coords, { color, radius: 8 }).addTo(map)
      .bindPopup(`
        <b>${h.nombre}</b><br>
        ${h.tipo}<br>
        ${h.activo ? "Activo" : "No disponible"}<br>
        ${distancia ? `📏 ${distancia} km<br>` : ""}
        <a href="https://www.google.com/maps?q=${h.coords}" target="_blank">📍 Ir</a>
      `);

    markers.push(marker);
  });

  if (lista.length > 0) {
    map.setView(lista[0].coords, 14);
  }
}

// FILTRO ARREGLADO
function filtrar() {
  let texto = document.getElementById("busqueda").value.toLowerCase();
  let tipo = document.getElementById("tipoFiltro").value;

  let filtrados = hospitales.filter(
    (h) =>
      h.nombre.toLowerCase().includes(texto) &&
      (tipo === "todos" || h.tipo === tipo),
  );

  if (filtrados.length === 0) {
    document.getElementById("mensaje").innerText =
      "❌ No se encontraron hospitales";
  } else {
    document.getElementById("mensaje").innerText = "";
  }

  mostrarHospitales(filtrados);
}

// UBICACIÓN MEJORADA
function obtenerUbicacion() {
  if (!navigator.geolocation) {
    alert("Tu navegador no soporta ubicación");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = [pos.coords.latitude, pos.coords.longitude];

      L.marker(userLocation).addTo(map).bindPopup("📍 Estás acá").openPopup();

      map.setView(userLocation, 14);

      mostrarHospitales(hospitales);
      mostrarMasCercano();
    },
    () => {
      alert("No se pudo obtener ubicación");
    },
  );
}

// MÁS CERCANO MEJOR
function mostrarMasCercano() {
  if (!userLocation) return;

  let ordenados = hospitales
    .map((h) => ({
      ...h,
      dist: calcularDistancia(userLocation, h.coords),
    }))
    .sort((a, b) => a.dist - b.dist);

  let cercano = ordenados[0];

  document.getElementById("cercano").innerText =
    `🏥 Más cercano: ${cercano.nombre} (${cercano.dist.toFixed(2)} km)`;
}

// TURNOS
function cargarSelect() {
  let select = document.getElementById("hospitalSelect");
  hospitales.forEach((h) => {
    let op = document.createElement("option");
    op.value = h.nombre;
    op.text = h.nombre;
    select.appendChild(op);
  });
}

function reservarTurno() {
  let h = hospitalSelect.value;
  let f = fecha.value;
  let ho = hora.value;

  if (!f || !ho) return alert("Completar todo");

  let turnos = JSON.parse(localStorage.getItem("turnos")) || [];
  turnos.push({ h, f, ho });
  localStorage.setItem("turnos", JSON.stringify(turnos));

  mostrarTurnos();
}

function mostrarTurnos() {
  listaTurnos.innerHTML = "";
  let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

  turnos.forEach((t) => {
    let li = document.createElement("li");
    li.textContent = `${t.h} - ${t.f} ${t.ho}`;
    listaTurnos.appendChild(li);
  });
}

// INIT
mostrarHospitales(hospitales);
cargarSelect();
mostrarTurnos();
