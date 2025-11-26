    const primerArticle = document.querySelector("article");
    const mainElement = document.querySelector("main");

    if (primerArticle && mainElement) {
        const articleClonado = primerArticle.cloneNode(true);
        mainElement.appendChild(articleClonado);
    }
