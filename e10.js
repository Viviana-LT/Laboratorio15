const nuevoH3 = document.createElement("h3");
nuevoH3.textContent = "Encabezado 3 con JS";

const p = document.querySelector("p");
const cuerpo = document.body;

cuerpo.insertBefore(nuevoH3, p);