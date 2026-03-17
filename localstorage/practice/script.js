// function saveName() {
//   let name = document.getElementById("username").value;

//   localStorage.setItem("userName", name);
// }

// function showName() {
//   let savedName = localStorage.getItem("userName");

//   document.getElementById("output").innerText =
//     "Stored Name: " + savedName;
// }

// function saveName(){
//   let name = document.getElementById("username").value;

//   localStorage.setItem("username",name)
// }

// function showName(){
//   let savedName = localStorage.getItem("username");
//   document.getElementById("output").innerText =
//   `saved name : ${savedName} `
// }

function saveName() {
  let name = document.getElementById("username").value;

  if (!name) {
    alert("Please enter a name", MyTimeout);
  } else {
    localStorage.setItem("username", name);
    document.getElementById("output").innerText = "name added succesfully";
    alert("name added", MyTimeout);
  }
}

function showName() {
  let savedName = localStorage.getItem("username");

  if (!savedName) {
    document.getElementById("output").innerText = "First add a name";
  } else {
    document.getElementById("output").innerText = `Saved name : ${savedName}`;
  }
}

function deleteName() {
  let data = localStorage.getItem("username");
  if (!data) {
    document.getElementById("output").innerText =
      "first add a name then delete";
  } else {
    localStorage.removeItem("username");
    document.getElementById("output").innerText = "name deleted succesfully";
  }
}

function MyTimeout() {
  setTimeout(() => {
    alert("Timeout finished");
  }, 3000);
}

