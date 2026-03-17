// fetch('https://jsonplaceholder.typicode.com/posts')
//   .then(response => response.json())
//   .then(data => {for(let i = 0; i < data.length; i++) {
//     console.log(data[i].title)
//   }})
//   .catch(error => console.error('Error:', error));




fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(data => {

    const container = document.querySelector(".card");

    data.forEach(product => {

      // Create main card
      const card = document.createElement("div");
      card.classList.add("card");

      // Image
      const img = document.createElement("img");
      img.src = product.image;

      // Title
      const title = document.createElement("div");
      title.classList.add("title");
      title.innerText = product.title;

      // Category
      const category = document.createElement("div");
      category.classList.add("category");
      category.innerText = product.category;

      // Price
      const price = document.createElement("div");
      price.classList.add("price");
      price.innerText = "₹ " + Math.round(product.price * 80);

      // Rating
      const rating = document.createElement("div");
      rating.classList.add("rating");
      rating.innerText =
        "⭐ " + product.rating.rate +
        " (" + product.rating.count + " reviews)";

      // Stock (fake — API doesn’t give stock)
      const stock = document.createElement("div");
      stock.classList.add("stock");
      stock.innerText = "In Stock: " + (product.rating.count + 10);

      // Button
      const btn = document.createElement("button");
      btn.classList.add("btn");
      btn.innerText = "Add to Cart";

      // Append all
      card.append(img, title, category, price, rating, stock, btn);

      container.appendChild(card);

    });

  })
  .catch(error => console.error("Error:", error));



    