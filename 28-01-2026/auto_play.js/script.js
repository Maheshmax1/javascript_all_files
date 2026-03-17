const employees = [
  { name: "Arjun", role: "Developer", email: "arjun@work.com" },
  { name: "Sara", role: "Designer", email: "sara@work.com" },
  { name: "Leo", role: "Manager", email: "leo@work.com" },
];

var root=document.getElementById("root")

// myBtn.addEventListener("click", () => {

//   let container=  
//   const div = document.createElement("div");

//   div.style.width = "400px";
//   div.style.height = "400px";
//   div.style.border = "1px solid black";
//   div.style.display = "flex";
//   div.style.flexDirection = "row";
//   div.style.alignContent = "centre";
//   div.style.textAlign = "centre";

//   div.innerHTML=` <h1> ${employees.name}<h1/>`
//   root.append(div)
// });
// create container 
let = container =document.createElement("div")


for (let i =0; i< employees.length;i=i+1){
    // step 1
    let myCard =document.createElement("div")
    // step 2
    let {name, role, email}=employees[i]
    // step 3
    let nameSpan = document.createElement("div")
    let roleSpan = document.createElement("div")
    let emailSpan = document.createElement("div")

    nameSpan.innerText = name
    roleSpan.innerText= role
    emailSpan.innerText = email

    // step 4
    myCard.appendChild(nameSpan)
    myCard.appendChild(roleSpan)
    myCard.appendChild(emailSpan)

    // adding style 
    myCard.classList.add("card")

    if (role == 'Manager') {
        myCard.classList.add('manager-bg');
    }

    myCard.appendChild(nameSpan);
    myCard.appendChild(roleSpan);
    myCard.appendChild(emailSpan);

    // todo : step 4: i want to append each employee card to the Container
    container.appendChild(myCard);

}
document.body.appendChild(container);
