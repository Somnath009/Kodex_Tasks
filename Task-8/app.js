let box = document.querySelector(".box");

let originalColor = "skyblue";

box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = "orange"
})
box.addEventListener("mouseleave", () => {
    box.style.backgroundColor = originalColor
})