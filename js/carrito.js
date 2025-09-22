// Productos de ejemplo
const productos = [
  { id: 1, nombre: "Producto #1", precio: 45000, imagen: "img/zapatillas.jpg" },
  { id: 2, nombre: "Producto #2", precio: 65000, imagen: "img/camiseta.jpg" },
  { id: 3, nombre: "Producto #3", precio: 15000, imagen: "img/balon.jpg" },
  { id: 4, nombre: "Producto #4", precio: 20000, imagen: "img/short.jpg" },
  { id: 5, nombre: "Producto #5", precio: 30000, imagen: "img/guantes.jpg" },
  { id: 6, nombre: "Producto #6", precio: 18000, imagen: "img/polera.jpg" },
  { id: 7, nombre: "Producto #7", precio: 50000, imagen: "img/botines.jpg" },
  { id: 8, nombre: "Producto #8", precio: 22000, imagen: "img/mochila.jpg" },
  { id: 9, nombre: "Producto #9", precio: 12000, imagen: "img/rodilleras.jpg" },
  { id: 10, nombre: "Producto #10", precio: 35000, imagen: "img/chaqueta.jpg" },
  { id: 11, nombre: "Producto #11", precio: 7000, imagen: "img/calcetas.jpg" },
  { id: 12, nombre: "Producto #12", precio: 20000, imagen: "img/basket.jpg" }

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
