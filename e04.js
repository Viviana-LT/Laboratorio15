const primerh2 = document.querySelector("h2");
console.log(primerh2.textContent);

const parrafos = document.querySelectorAll("p");
parrafos.forEach(parr => {
    parr.textContent = "Texto modificado dinámicamente";
});