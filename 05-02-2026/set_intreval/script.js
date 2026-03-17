const startBtn = document.getElementById("startBtn");
const timeInput = document.getElementById("timeInput");
const display = document.getElementById("display");

startBtn.onclick = function () {

let time = timeInput.value;

const timer = setInterval(function () {


time--;
display.innerText = "Time Left: " + time + " sec";

if (time == 0) {
  clearInterval(timer);
  alert("Time's up!");
}}, 1000);
};

startBtn.addEventListener("click",()=>{
    let time = timeInput.value

})
