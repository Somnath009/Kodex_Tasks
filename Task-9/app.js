let btn = document.querySelector("#btn");
let message = document.querySelector("#message");

btn.addEventListener("click", () => {
    message.textContent = "Button Clicked";
    btn.disabled = true;
});