let box = document.querySelector(".box");
let leftBtn = document.querySelector("#left");
let rightBtn = document.querySelector("#right");

let rotation = 0;

leftBtn.addEventListener("click", () => {
    rotation += 45;
    box.style.transform = `rotate(${rotation}deg)`
})

rightBtn.addEventListener("click", () => {
    rotation += -45;
    box.style.transform = `rotate(${rotation}deg)`
})