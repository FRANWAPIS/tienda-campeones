// Arreglo de regiones y comunas
const regiones = {
  "Región Metropolitana": ["Santiago", "Puente Alto", "Maipú"],
  "Valparaíso": ["Valparaíso", "Viña del Mar", "Quilpué"],
  "Biobío": ["Concepción", "Talcahuano", "Los Ángeles"],
  "Araucanía": ["Temuco", "Villarrica", "Angol"],
  "Los Lagos": ["Puerto Montt", "Osorno", "Castro"]
};

const regionSelect = document.getElementById("region");
const comunaSelect = document.getElementById("comuna");

// Cargar regiones
Object.keys(regiones).forEach(region => {
  const opt = document.createElement("option");
  opt.value = region;
  opt.textContent = region;
  regionSelect.appendChild(opt);
});

// Cambiar comunas al seleccionar región
regionSelect.addEventListener("change", function() {
  comunaSelect.innerHTML = "<option value=''>Seleccione</option>";
  if (regiones[this.value]) {
    regiones[this.value].forEach(comuna => {
      const opt = document.createElement("option");
      opt.value = comuna;
      opt.textContent = comuna;
      comunaSelect.appendChild(opt);
    });
  }
});

// Validar correo
function validarCorreo(correo) {
  const regex = /^[\w.-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;
  return regex.test(correo);
}

// Validar RUN
function validarRun(run) {
  const regex = /^[0-9]{7,8}[0-9Kk]{1}$/;
  return regex.test(run);
}

// Validación de formulario Usuario
document.getElementById("formUsuario").addEventListener("submit", function(e) {
  e.preventDefault();
  const run = this.run.value.trim();
  const correo = this.correo.value.trim();

  if (!validarRun(run)) {
    alert("❌ RUN inválido. Ejemplo correcto: 19011022K");
    return;
  }

  if (!validarCorreo(correo)) {
    alert("❌ El correo debe ser @duoc.cl, @profesor.duoc.cl o @gmail.com");
    return;
  }

  alert("✅ Usuario registrado correctamente");
  this.reset();
});
