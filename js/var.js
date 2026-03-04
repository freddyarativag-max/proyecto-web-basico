// Datos simulados (como si vinieran de una API)
// Array de objetos (catálogo)
const catalogo = [
  { id: 1, nombre: "HTML desde Cero", categoria: "Frontend", nivel: "Inicial", horas: 6 },
  { id: 2, nombre: "CSS Profesional", categoria: "Frontend", nivel: "Intermedio", horas: 8 },
  { id: 3, nombre: "JavaScript Moderno", categoria: "Frontend", nivel: "Intermedio", horas: 12 },
  { id: 4, nombre: "React Básico", categoria: "Frontend", nivel: "Avanzado", horas: 15 },
  { id: 5, nombre: "PHP con XAMPP", categoria: "Backend", nivel: "Inicial", horas: 10 },
  { id: 6, nombre: "Node.js Fundamentos", categoria: "Backend", nivel: "Intermedio", horas: 14 },
  { id: 7, nombre: "MySQL y Bases de Datos", categoria: "Backend", nivel: "Inicial", horas: 9 },
  { id: 8, nombre: "Git y GitHub Profesional", categoria: "DevTools", nivel: "Intermedio", horas: 5 },
  { id: 9, nombre: "Docker Básico", categoria: "DevOps", nivel: "Inicial", horas: 7 },
  { id: 10, nombre: "Testing de Software", categoria: "QA", nivel: "Intermedio", horas: 11 }
];

let datosCargados = [];
let datosFiltrados = [];

const btnCargar = document.getElementById("btnCargar");
const btnLimpiar = document.getElementById("btnLimpiar");
const buscador = document.getElementById("buscador");
const contenedor = document.getElementById("contenedor");
const estado = document.getElementById("estado");
const kpiTotal = document.getElementById("kpiTotal");
const kpiFiltrados = document.getElementById("kpiFiltrados");

function nowStr(){
  const d = new Date();
  return d.toLocaleString();
}

function setEstado(texto){
  estado.textContent = `Estado: ${texto} (${nowStr()})`;
}

function setKPIs(total, filtrados){
  kpiTotal.textContent = String(total);
  kpiFiltrados.textContent = String(filtrados);
}

// Renderizado dinámico en pantalla
function render(lista){
  contenedor.innerHTML = "";

  if (!datosCargados.length){
    contenedor.innerHTML = `<p><small>Presiona <b>"Cargar datos"</b> para ver el catálogo.</small></p>`;
    setKPIs(0, 0);
    return;
  }

  if(lista.length === 0){
    contenedor.innerHTML = `<p><small>No hay resultados para mostrar.</small></p>`;
    setKPIs(datosCargados.length, 0);
    return;
  }

  lista.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <h3>${item.nombre}</h3>
      <small>ID: ${item.id} • ${item.nivel} • ${item.horas}h</small><br/>
      <span class="tag">${item.categoria}</span>
    `;
    contenedor.appendChild(div);
  });

  setKPIs(datosCargados.length, lista.length);
}

// Buscador con filtro en tiempo real
function aplicarFiltro(){
  const q = buscador.value.trim().toLowerCase();

  if (!datosCargados.length){
    console.log("Aún no has cargado datos. Presiona 'Cargar datos'.");
    render([]);
    return;
  }

  if(q === ""){
    datosFiltrados = [...datosCargados];
  } else {
    datosFiltrados = datosCargados.filter(x =>
      x.nombre.toLowerCase().includes(q) ||
      x.categoria.toLowerCase().includes(q)
    );
  }

  render(datosFiltrados);
}

btnCargar.addEventListener("click", () => {
  datosCargados = [...catalogo];
  datosFiltrados = [...datosCargados];

  // console.log() visible en consola
  console.log("Datos cargados:", datosCargados);

  setEstado("Datos cargados correctamente");
  buscador.value = "";
  render(datosFiltrados);
});

btnLimpiar.addEventListener("click", () => {
  datosCargados = [];
  datosFiltrados = [];
  buscador.value = "";

  setEstado("Sin cargar");
  contenedor.innerHTML = "";

  // console.log() visible en consola
  console.log("Catálogo limpiado");

  render([]); // deja el mensaje guía
});

buscador.addEventListener("input", aplicarFiltro);

// Estado inicial
setEstado("Sin cargar");
console.log("Mini App lista. Presiona 'Cargar datos'.");
render([]);