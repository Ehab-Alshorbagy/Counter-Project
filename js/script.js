// get the localStorage Value Or 0
let count = Number(localStorage.getItem("count")) || 0;

// page variables
const countValue = document.getElementById("count");
const decreaseBtn = document.getElementById("dec");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("inc");

// view the value when the page open
countValue.textContent = count;

decreaseBtn.addEventListener("click", () => {
    count--;
    countValue.textContent = count;
    localStorage.setItem("count", count); 
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countValue.textContent = count;
    localStorage.setItem("count", count); 
});

increaseBtn.addEventListener("click", () => {
    count++;
    countValue.textContent = count;
    localStorage.setItem("count", count); 
});
