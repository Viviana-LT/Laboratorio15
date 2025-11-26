const parrAntiguo = document.getElementById("parrafo-original");
const nuevoDiv = document.createElement("div");
    
nuevoDiv.textContent = "Párrafo reemplazado";
nuevoDiv.classList.add("reemplazo");

parrAntiguo.replaceWith(nuevoDiv);