// Validación formulario Producto
document.getElementById("formProducto").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Producto registrado correctamente");
  this.reset();
});
