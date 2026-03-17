const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    category: "Electronics",
    rating: 4.5,
    image:
      "https://m.media-amazon.com/images/I/610ub5kytVL._AC_UF1000,1000_QL80_.jpg",
    description: "High-quality wireless headphones with noise cancellation.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    category: "Wearables",
    rating: 4.3,
    image:
      "https://zebronics.com/cdn/shop/products/zeb-iconic-lite-pic3.jpg?v=1672482509&width=1000",
    description: "Track fitness, heart rate, and notifications on the go.",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 1499,
    category: "Accessories",
    rating: 4.2,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0NMHGbeEyb-0QUyQscNE5tU3ICAkfHL7wsw&s",
    description: "Water-resistant backpack with padded laptop compartment.",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 1999,
    category: "Electronics",
    rating: 4.4,
    image:
      "https://5.imimg.com/data5/SELLER/Default/2022/4/WQ/XP/UP/49331768/tg113-waterproof-portable-bluetooth-speaker-with-powerful-sound-enhanced-bass.jpg",
    description: "Portable speaker with deep bass and long battery life.",
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 3499,
    category: "Footwear",
    rating: 4.6,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgIxGE9s8f65fL8tYB8-jZJ94eC7HXXtcOVg&s",
    description: "Lightweight shoes designed for comfort and performance.",
  },
];
let body = document.querySelector("body")
body.style.margin="0"
body.style.backgroundColor="rgb(202, 180, 37)"

const heading = document.getElementById("heading")
heading.style.textAlign="center"



container = document.getElementById("container")
container.style.display="flex"


function renderFunction(eachProduct){

    eachProduct.forEach(product => {
        let card = document.createElement("div")
        card.style.border="1px solid black"
        card.style.backgroundColor="white"
        


        let image = document.createElement("img")
        image.src=product.image
        image.style.width="400px"
        image.style.height="400px"

        let details = document.createElement("div")
        details.style.width="400px"
        details.style.height="400px"
        details.style.display="grid"
        details.style.gridTemplateColumns="repeat(3,1fr)"

        let name = document.createElement("p")
        name.innerText=product.name

        let price = document.createElement("p")
        price.innerText=product.price
        price.style.fontWeight="bold"

        let rating = document.createElement("p")
        rating.innerText=product.rating
        rating.style.color="red"

        let category = document.createElement("p")
        category.innerText=product.category


        

        

        let description = document.createElement("p")
        description.innerText=product.description


        


        
        details.append(name,price,category,rating,description)
        card.append(image,details)
        container.appendChild(card)
        
    });
}
renderFunction(products)

