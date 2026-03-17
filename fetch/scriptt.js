fetch("https://my-json-server.typicode.com/msbAtGit/bootcamp-products-api/products")
  .then(response => response.json())
  .then(data => {

    const container = document.querySelector(".container");

    data.forEach(product => {

        // creating the card 

        const card  = document.createElement("div")
        card.classList.add("card")

        // creating image 
        const image = document.createElement("img")
        image.src = product.image

        // creating title 

        const title = document.createElement("div")
        title.classList.add("title")
        title.innerHTML=product.title


        // creating category 

        const category = document.createElement("div");
        category.classList.add("category");
        category.innerText = product.category;

        // creating price 

        const price = document.createElement("div");
        price.classList.add("price");
        price.innerText = product.price

        // creating rating 

        const rating = document.createElement("div");
        rating.classList.add("rating");
        rating.innerText=product.rating.rate +product.rating.count


        // creating  Stock 
        const stock = document.createElement("div");
        stock.classList.add("stock");

        // creating button 

        const btn = document.createElement("button");
        btn.classList.add("btn");
        btn.innerText = "Add to Cart";

           // Append all
        card.append(image, title, category, price, rating,stock, btn);

        container.appendChild(card);
    
    });

  })
  .catch(error => console.error("Error:", error));


// const button = document.getElementById("btn");

// button.addEventListener("click", () => {

//   const searchValue = document.getElementById("searchInput").value.toLowerCase();

//   fetch("https://my-json-server.typicode.com/msbAtGit/bootcamp-products-api/products")
//     .then(response => response.json())
//     .then(data => {

//       const container = document.querySelector(".container");
//       container.innerHTML = ""; // clear old cards

//       data.forEach(product => {

//         // Filter by category + stock
//         if (product.stock && product.category.toLowerCase() === searchValue) {

//           const card = document.createElement("div");
//           card.classList.add("card");

//           const image = document.createElement("img");
//           image.src = product.image;

//           const title = document.createElement("div");
//           title.innerText = product.title;

//           const category = document.createElement("div");
//           category.innerText = product.category;

//           const price = document.createElement("div");
//           price.innerText = `₹ ${product.price}`;

//           card.append(image, title, category, price);
//           container.appendChild(card);
//         }

//       });

//     })
//     .catch(error => console.error("Error:", error));

// });