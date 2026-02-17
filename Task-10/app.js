let red = document.querySelector("#red");
let yellow = document.querySelector("#yellow");
let green = document.querySelector("#green");

let stopBtn = document.querySelector("#stop");
let readyBtn = document.querySelector("#ready");
let goBtn = document.querySelector("#go");

function resetLights() {
    red.style.backgroundColor = "grey";
    yellow.style.backgroundColor = "grey";
    green.style.backgroundColor = "grey";
}

stopBtn.addEventListener("click", () => {
    resetLights();
    red.style.backgroundColor = "red";
});

readyBtn.addEventListener("click", () => {
    resetLights();
    yellow.style.backgroundColor = "yellow";
});

goBtn.addEventListener("click", () => {
    resetLights();
    green.style.backgroundColor = "green";
});