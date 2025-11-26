const divs = document.querySelectorAll("div");

const colores = [
        '#ffc6b9ff',
        '#b0f2bcff',
        '#b7c4ffff',
        '#ffb2dbff',
        '#ccfffcff',
        '#fff6c7ff',
        '#d7b9ffff'  
]

divs.forEach((div, i) => {
    const color = i%colores.length;
    
    div.style.backgroundColor = colores[i];
})