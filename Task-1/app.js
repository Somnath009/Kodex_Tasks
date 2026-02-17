let text = document.querySelector("p");
let btn = document.querySelector("button");

let isChanged = false;

btn.addEventListener("click", () => {
  if (isChanged == false) {
    text.innerHTML = "i am Somnath";
    isChanged = true;
  } else {
    text.innerHTML = "Hello Everyone..";
    isChanged = false;
  }
});
