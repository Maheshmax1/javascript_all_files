var incBtn = document.getElementById("add")
var decBtn = document.getElementById("decrease")
var root = document.getElementById("root")
var finalResult = document.getElementById("finalResult")
var resetBtn = document.getElementById("reset")

let stepperFunction = document.getElementById("stepperFunction")



incBtn.addEventListener("click",()=>{
    let temp = finalResult.innerText

    let count =parseInt(temp)
    count=count+1
    finalResult.innerHTML=count

    
}) 
decBtn.addEventListener("click",()=>{
    let temp = finalResult.innerText

    let count =parseInt(temp)
    count=count-1
    finalResult.innerHTML=count

    
}) 
resetBtn.addEventListener("click",()=>{
    finalResult.innerText =0;

    
}) 

