async function loadProducts() {
  try {
    const response = await fetch("https://my-json-server.typicode.com/msbAtGit/bootcamp-products-api/products");
    const data = await response.json();

    const container = document.querySelector(".container");

    data.forEach(product => {

      // creating the card
      const card = document.createElement("div");
      card.classList.add("card");

      // image
      const image = document.createElement("img");
      image.src = product.image;

      // title
      const title = document.createElement("div");
      title.classList.add("title");
      title.innerText = product.title;

      // category
      const category = document.createElement("div");
      category.classList.add("category");
      category.innerText = product.category;

      // price
      const price = document.createElement("div");
      price.classList.add("price");
      price.innerText = product.price;

      // rating
      const rating = document.createElement("div");
      rating.classList.add("rating");
      rating.innerText = product.rating.rate + " (" + product.rating.count + ")";

      // stock[]
      const stock = document.createElement("div");
      stock.classList.add("stock");

      // button
      const btn = document.createElement("button");
      btn.classList.add("btn");
      btn.innerText = "Add to Cart";

      // append
      card.append(image, title, category, price, rating, stock, btn);
      container.appendChild(card);
    });

  } catch (error) {
    console.error("Error:", error);
  }
}

loadProducts();

async function loadProducts() {
  try {
    const response = await fetch("https://my-json-server.typicode.com/msbAtGit/instafeed-api/posts");
    const data = await response.json();

    const container = document.getElementById("root");

    data.forEach(el => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${el.username}</h3>
        <img src="${el.image}" width="300"/>
        <p>${el.description}</p>
        <p>❤️ ${el.likes} Likes | 💬 ${el.comments} Comments</p>
        <small>${el.timestamp}</small>
      `;

      container.appendChild(card);

    });

  } catch (error) {
    console.log("Error fetching data:", error);
  }
}

loadProducts();