const lista = document.querySelector("ul");

    if (lista && lista.lastElementChild) {
        const ultimoItem = lista.lastElementChild;
        
        lista.insertBefore(ultimoItem, lista.firstElementChild);
    }