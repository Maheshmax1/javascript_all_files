// // inputs
// let input1 = document.getElementById("input1")

// let input2 = document.getElementById("input2")

// // buttons
// let addBtn = document.getElementById("add")
// let subBtn = document.getElementById("sub")
// let multiplyBtn = document.getElementById("multiply")
// let divisionBtn = document.getElementById("division")

// // showing result container
// let resultBox = document.getElementById("resultBox")


// // adding function 
// addBtn.addEventListener("click",()=>{

//      if (!input1.value || !input2.value){
//     alert("enter the value ")

// }
   
//     let value1 = parseInt(input1.value) 
//     let value2 = parseInt(input2.value) 

//     // console.log(value1+value2)

//     let result = value1+value2

//     let box = document.createElement("div")
//     box.innerHTML=`<p>${result}</p>`
//     input1.value = ""
//     input2.value = ""

//     // let box = document.innerHTML=`<p>${result}</p>`

//     resultBox.appendChild(box)

// })

// // subracting function 

// subBtn.addEventListener("click",()=>{

//      if (!input1.value || !input2.value){
//     alert("enter the value ")

// }
   
//     let value1 = parseInt(input1.value) 
//     let value2 = parseInt(input2.value) 

//     // console.log(value1+value2)

//     let result = value1-value2

//     let box = document.createElement("div")
//     box.innerHTML=`<p>${result}</p>`
//     input1.value = ""
//     input2.value = ""

//     // let box = document.innerHTML=`<p>${result}</p>`

//     resultBox.appendChild(box)

// })

// // subracting function 

// multiplyBtn.addEventListener("click",()=>{

//      if (!input1.value || !input2.value){
//     alert("enter the value ")

 
// }
   
//     let value1 = parseInt(input1.value) 
//     let value2 = parseInt(input2.value) 

//     // console.log(value1+value2)

//     let result = value1*value2

//     let box = document.createElement("div")
//     box.innerHTML=`<p>${result}</p>`
//     input1.value = ""
//     input2.value = ""

//     // let box = document.innerHTML=`<p>${result}</p>`

//     resultBox.appendChild(box)

// })

// // division function 

// divisionBtn.addEventListener("click",()=>{

//      if (!input1.value || !input2.value){
//     alert("enter the value ")

    
// }
   
//     let value1 = parseInt(input1.value) 
//     let value2 = parseInt(input2.value) 

//     // console.log(value1+value2)

//     let result = value2%value1

//     let box = document.createElement("div")
//     box.innerHTML=`<p>${result}</p>`
//     input1.value = ""
//     input2.value = ""

//     // let box = document.innerHTML=`<p>${result}</p>`

//     resultBox.appendChild(box)

// })
// input1.addEventListener("click",()=>{
//     resultBox.innerText=""
// })
// input2.addEventListener("click",()=>{
//     resultBox.innerText=""
// })

// Inputs
const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");

// Buttons
const addBtn = document.getElementById("add");
const subBtn = document.getElementById("sub");
const multiplyBtn = document.getElementById("multiply");
const divisionBtn = document.getElementById("division");

// Result box
const resultBox = document.getElementById("resultBox");


// 🔹 Common function for calculation
function calculate(operator) {

    let value1 = Number(input1.value);
    let value2 = Number(input2.value);

    // Validation
    if (input1.value === "" || input2.value === "") {
        alert("Please enter both values");
        return;
    }

    if (operator === "/" && value2 === 0) {
        alert("Cannot divide by zero");
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = value1 + value2;
            break;

        case "-":
            result = value1 - value2;
            break;

        case "*":
            result = value1 * value2;
            break;

        case "/":
            result = value1 / value2;
            break;
    }

    // Show result
    resultBox.innerText = result;

    // Clear inputs
    input1.value = "";
    input2.value = "";
}


// 🔹 Button events
addBtn.addEventListener("click", () => calculate("+"));
subBtn.addEventListener("click", () => calculate("-"));
multiplyBtn.addEventListener("click", () => calculate("*"));
divisionBtn.addEventListener("click", () => calculate("/"));

// Clear result when typing again
input1.addEventListener("input", () => resultBox.innerText = "");
input2.addEventListener("input", () => resultBox.innerText = "");



