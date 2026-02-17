let btn = document.querySelector("button");
let box = document.querySelector(".box");

let isVisible = true;

btn.addEventListener("click", () => {
    box.classList.toggle("hidden")
});