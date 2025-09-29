// --- Referencias a elementos del DOM ---
const inputItem = document.getElementById("item");
const btnAgregar = document.getElementById("agregar");
const btnLimpiar = document.getElementById("limpiar");
const contenedor = document.getElementById("contenedor");

// Array que contendrá los ítems
let items = [];

// --- Cargar lista si existe en localStorage ---
if (localStorage.getItem("items")) {
  items = JSON.parse(localStorage.getItem("items"));
  mostrarLista();
}

// --- Función para renderizar los ítems en pantalla ---
function mostrarLista() {
  contenedor.innerHTML = "";
  items.forEach((item) => {
    let li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = item;
    contenedor.appendChild(li);
  });
}

// --- Agregar nuevo ítem ---
btnAgregar.addEventListener("click", () => {
  let nuevoItem = inputItem.value.trim();

  if (nuevoItem !== "") {
    items.push(nuevoItem); // añadir al array
    localStorage.setItem("items", JSON.stringify(items)); // guardar
    mostrarLista(); // actualizar vista
    inputItem.value = ""; // limpiar campo
  }
});

// --- Limpiar lista ---
btnLimpiar.addEventListener("click", () => {
  localStorage.removeItem("items"); // borrar almacenamiento
  items = []; // resetear array
  mostrarLista(); // actualizar vista (vacía)
});
