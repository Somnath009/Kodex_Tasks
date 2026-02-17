let box = document.querySelector(".box");
let btn = document.querySelector("button");

let colors = ["red", "green", "blue"];
let index = 0;

btn.addEventListener("click", () => {
    box.style.backgroundColor = colors[index];
    index = (index + 1) % colors.length;
});