const figure = document.querySelector(".image");
const image = figure.querySelector("img");
image.addEventListener("load", () => { figure.hidden = false; });
image.src = image.dataset.source;
