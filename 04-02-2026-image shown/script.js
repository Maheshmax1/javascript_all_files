// const imageLink = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0NMHGbeEyb-0QUyQscNE5tU3ICAkfHL7wsw&s"
const imageLink = "https://images.photowall.com/products/57308/dragon-on-the-rock.jpg?h=699&q=85"

const box = document.getElementById("box")
const button = document.getElementById("button")


// option 1

// button.addEventListener("click", () => {
//     box.innerHTML = `<img src="${imageLink}" style="width:300px" />`
// })


// option 2A

button.addEventListener("click", () => {
    const imageBox = document.createElement("img")
    imageBox.src = imageLink
    imageBox.style.width = "300px"

    box.appendChild(imageBox)
})