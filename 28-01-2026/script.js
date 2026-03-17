var myBtn = document.getElementById("submitBtn")

//create an event listener
myBtn.addEventListener("click",()=>{
//    const mybox=document.createElement("myDiv")
   
    



// console.log("Hello world")

var myDiv =document.createElement("div");


myDiv.style.width="500px";
myDiv.style.height="500px";
myDiv.style.border="1px solid black";
myDiv.style.display="flex";
myDiv.style.justifyContent="center";
myDiv.style.backgroundColor="cornflowerblue";
myDiv.style.fontSize="25px";
myDiv.style.color="white"
myDiv.style.borderRadius="10px"
myDiv.style.alignItems="center"
myDiv.style.padding="20px"


var content = "welcome to java script"
myDiv.innerHTML = `<h1>${content}<h2/>`

document.body.appendChild(myDiv)
alert("box is created")
})