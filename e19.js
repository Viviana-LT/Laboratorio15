    document.addEventListener("DOMContentLoaded", () => {
    
    const seccion = document.querySelector("section");

    if (seccion) {
        const nuevoH2 = document.createElement("h2");
        nuevoH2.textContent = "Título nuevo";
        seccion.appendChild(nuevoH2);

        const descripcionP = document.createElement("p");
        descripcionP.textContent = "Descripción generada";
        seccion.appendChild(descripcionP);

        const listaFinal = document.createElement("ul");
        for (let i = 1; i <= 3; i++) {
            const li = document.createElement("li");
            li.textContent = "Ítem de lista " + i;
            listaFinal.appendChild(li);
        }
        seccion.appendChild(listaFinal);

        const h2Original = seccion.querySelector("h2");
        if (h2Original) {
            h2Original.remove();
        }
    }
});