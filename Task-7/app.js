let input = document.querySelector("#textInput");
let output = document.querySelector("#output");

input.addEventListener("input", () => {
    output.textContent = input.value;
});