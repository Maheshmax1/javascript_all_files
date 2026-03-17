var letter = document.getElementById("fname")
var myBtn = document.getElementById("mybtn")
var root = document.querySelector(".root")

myBtn.addEventListener("click", () => {
    root.innerHTML = ""   // clear previous output

    var words = letter.value.split(",")

    for (let word of words) {
        // if (word.trim() !== "") {
            let div = document.createElement("div")
            div.className = "box"
            div.textContent = word
            root.appendChild(div)
        }
    }
// }
)
root.appendChild(div)

