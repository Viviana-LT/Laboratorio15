const primerh2 = document.querySelector("h2");
console.log(primerh2.textContent);

const parrafos = document.querySelectorAll("p");
parrafos.forEach(parr => {
    parr.textContent = "Texto modificado dinámicamente";
});

const primeraImg = document.querySelector("img");
primeraImg.setAttribute("src", "https://www.xtrafondos.com/wallpapers/paisaje-nevado-en-el-bosque-arte-digital-9759.jpg");
primeraImg.setAttribute("alt", "Otro paisaje");