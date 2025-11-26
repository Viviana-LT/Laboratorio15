const nuevoUL = document.createElement("ul");
const seccion = document.getElementById("sec");

for(let i=1; i<=5; i++){
    const nuevoLI = document.createElement("li");
    nuevoLI.textContent = `Elemento ${i}`
    nuevoUL.appendChild(nuevoLI);
}

seccion.prepend(nuevoUL);
