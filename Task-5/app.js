let countDisplay = document.querySelector("#count");
let increaseBtn = document.querySelector("#increase");
let decreaseBtn = document.querySelector("#decrease");

let count = 0;

increaseBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

decreaseBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
  }
});
