let btn = document.querySelector("#modeBtn");
let body = document.body;

let isDark = false;

btn.addEventListener("click", () => {
    if(isDark == false){
        body.style.backgroundColor = "black";
        body.style.color = "white";
        isDark = true;
    } else {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        isDark = false;
    }
})