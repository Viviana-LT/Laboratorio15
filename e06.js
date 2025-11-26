document.addEventListener('DOMContentLoaded', () => {
    const itemsLista = document.querySelectorAll('li');

    itemsLista.forEach(item => {
        item.classList.add('resaltado');
        item.classList.remove('oculto');
    });
});