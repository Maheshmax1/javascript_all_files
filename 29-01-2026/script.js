var captainName = document.getElementById("captain") 
var keeperName = document.getElementById("keeper") 
const root = document.getElementById('root')
const body = document.getElementById("body")
const myBtn = document.querySelector('button')


myBtn.addEventListener("click",()=>{
    const div = document.createElement("div")
    // creating styles here 
    div.style.border="1px solid black"
    div.style.backgroundColor="blue"
    div.style.width="200px"
    div.style.height="50px"
    div.style.marginTop="50px"
    div.style.textAlign="center"
    div.style.alignContent="center"
    div.style.borderRadius="10px"
    div.style.color="white"




    div.innerHTML =`the captain is ${captainName.value}`
    root.appendChild(div)

   
})
myBtn.addEventListener("click",()=>{
    const div = document.createElement("div")
    div.style.border="1px solid black"
    div.style.width="200px"
    div.style.height="50px"
    div.style.borderRadius="8px"
    div.style.textAlign="center"
    div.style.alignContent="center"
    div.innerHTML =`the captain is ${keeperName.value}`
    root.appendChild(div)
})




// myBtn.addEventListener('click',()=>{
//     const div = document.createElement('div')
//     div.classList.add('card')
//     div.innerHTML = `The Captain name is${captainName.value},The Keeper Name${keeperName.value}`
//     root.appendChild(div)
// })
// header.addEventListener("click",()=>{
//     const div = document.createElement("div")
//     div.innerHTML = `The captain is ${captainName.value}`
//     root.appendChild(div)
// })
// myBtn.addEventListener("click",()=>{
//     const div = document.createElement("div")
//     // myBtn.style.width="200px"
//     // myBtn.style.height="200px"
//     // myBtn.style.border="1px solid black"
//     div.innerHTML = `The keeper is ${keeperName.value}`
//     root.appendChild(div)
// })

// myBtn.addEventListener("click",()=>{
// var myDiv = document.createElement('div');
//     myDiv.style.width='260px';
//     myDiv.style.border='1px solid #ccc';
//     myDiv.style.borderRadius='10px';
//     myDiv.style.margin='40px 0 0 100px';
//     myDiv.style.overflow='hidden';
//     myDiv.style.fontFamily='Arial';

   

    

// var body = document.createElement('div');
// body.style.padding='25px';
// body.style.textAlign='center';
// body.style.fontSize='16px';
// body.style.fontWeight='bold';
// body.innerText=keeperName;

// myDiv.appendChild(header);
// myDiv.appendChild(body);

// document.body.appendChild(myDiv);
// alert('Card created');    
// })