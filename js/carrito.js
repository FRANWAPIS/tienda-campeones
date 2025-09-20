// Productos de ejemplo
const productos = [
  { id: 1, nombre: "Producto #1", precio: 8000, imagen: "img/prod1.png" },
  { id: 2, nombre: "Producto #2", precio: 6000, imagen: "img/prod2.png" },
  { id: 3, nombre: "Producto #3", precio: 10000, imagen: "img/prod3.png" }
];

// Carrito (cargado desde localStorage)
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Elementos del DOM
const listaProductos = document.getElementById("lista-productos");
const totalSpan = document.getElementById("total");

// --- Funciones --- //

// Mostrar productos con controles de cantidad
function mostrarProductos() {
  listaProductos.innerHTML = "";

  productos.forEach(prod => {
    const cantidad = obtenerCantidad(prod.id);

    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <div class="info">
        <h3>${prod.nombre}</h3>
        <p class="precio">$ ${prod.precio.toLocaleString()}</p>
        <p>Cantidad en carrito: ${cantidad}</p>
      </div>
      <div class="controles">
        <button onclick="cambiarCantidad(${prod.id}, -1)">-</button>
        <span>${cantidad}</span>
        <button onclick="cambiarCantidad(${prod.id}, 1)">+</button>
      </div>
    `;

    listaProductos.appendChild(item);
  });

  actualizarTotal();
}

// Cambiar cantidad en carrito
function cambiarCantidad(id, cambio) {
  let productoEnCarrito = carrito.find(p => p.id === id);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad += cambio;
    if (productoEnCarrito.cantidad <= 0) {
      carrito = carrito.filter(p => p.id !== id);
    }
  } else if (cambio > 0) {
    carrito.push({ id, cantidad: 1 });
  }

  guardarCarrito();
  mostrarProductos();
}

// Obtener cantidad de un producto en carrito
function obtenerCantidad(id) {
  const producto = carrito.find(p => p.id === id);
  return producto ? producto.cantidad : 0;
}

// Calcular y mostrar total
function actualizarTotal() {
  let total = carrito.reduce((acc, p) => {
    const prod = productos.find(item => item.id === p.id);
    return acc + prod.precio * p.cantidad;
  }, 0);

  totalSpan.textContent = total.toLocaleString();
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Eliminar producto del carrito por índice
function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// Mostrar carrito completo (para página de carrito)
function mostrarCarrito() {
  listaProductos.innerHTML = "";
  let total = 0;

  carrito.forEach((p, index) => {
    const prod = productos.find(item => item.id === p.id);
    total += prod.precio * p.cantidad;

    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <div class="info">
        <h3>${prod.nombre}</h3>
        <p class="precio">$ ${prod.precio.toLocaleString()}</p>
        <p>Cantidad: ${p.cantidad}</p>
      </div>
      <div class="controles">
        <button onclick="eliminarProducto(${index})">Eliminar</button>
      </div>
    `;

    listaProductos.appendChild(item);
  });

  totalSpan.textContent = total.toLocaleString();
}

// --- Inicialización --- //
mostrarProductos();
