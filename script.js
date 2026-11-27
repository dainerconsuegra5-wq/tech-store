const recomendaciones = [
  "Salsa clásica para subir el ánimo: 'Extrañándote' — ideal para escuchar con buen sonido.",
  "Ritmo caribeño y costeño: perfecto para darle energía a la tarde.",
  "Sesión de percusión y bajos: excelente para concentrarte o activar el ambiente."
];

let indiceActual = 0;

function mostrarMensaje() {
  const salida = document.getElementById("mensaje-interactivo");
  const frase = recomendaciones[indiceActual];

  if (salida) {
    salida.textContent = frase;
  } else {
    alert(frase);
  }

  indiceActual = (indiceActual + 1) % recomendaciones.length;
}

function cambiarTemaColor() {
  const seccion = document.getElementById("interactivo");
  if (seccion) {
    seccion.classList.toggle("seccion-destacada");
  }
}