const contenedor = document.getElementById("contenedor-parrafos");
    
    if (contenedor) {
        const parrafos = Array.from(contenedor.querySelectorAll("p"));

        parrafos.sort((a, b) => {
            const textoA = a.textContent.toUpperCase();
            const textoB = b.textContent.toUpperCase();
            if (textoA < textoB) return -1;
            if (textoA > textoB) return 1;
            return 0;
        });

        parrafos.forEach(parrafo => {
            contenedor.appendChild(parrafo);
        });
    }