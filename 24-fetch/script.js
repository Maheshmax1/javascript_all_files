// posts: [
//   {
//     id: 1,
//     username: "codeacademy_official",
//     profilePic:
//       "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png",
//     image:
//       "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png",
//     likes: 1245,
//     comments: 89,
//     description: "Build Product Cards using Fetch API 🔥 #javascript #webdev",
//     timestamp: "2 hours ago",
//   },
//   {
//     id: 2,
//     username: "frontend_master",
//     profilePic:
//       "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png",
//     image:
//       "https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png",
//     likes: 980,
//     comments: 45,
//     description: "Understanding async/await made simple 🚀",
//     timestamp: "5 hours ago",
//   },
// ];
// async function loadProducts() {
//     try {
//         const response = await fetch("https://my-json-server.typicode.com/msbAtGit/instafeed-api/posts");
//         const data = await response.json();

//         const container = document.getElementById("root")

//         data.forEach(el => {
//             const card = document.createElement("div")
//             card.classList.add("card")

//             card.innerHTML=`
//             <h3>${el.username}</h3>
//             <img src="${el.image}" width="300px"/>
//             <p>${el.description}</p>
//             <p>${el.likes} Likes | ${el.comments} Comments </p>
//             <p>${el.timestamp} <button>Like</button</p>
            
//             `;
//             container.appendChild(card)
             
//         });

//     } catch (error){
//         console.log("error",error)
//     }
// }
// loadProducts()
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
        <img src="${el.image}" width="300px"/>
        <p>${el.description}</p>
        <p>
          <span class="like-count">${el.likes}</span> Likes |
          ${el.comments} Comments
        </p>
        <button class="like-btn">Like</button>
        <button class="dislike-btn">Dislike</button>
        <p>${el.timestamp}</p>
      `;

      const likeBtn = card.querySelector(".like-btn");
      const dislikeBtn = card.querySelector(".dislike-btn");
      const likeCount = card.querySelector(".like-count");


      let likes = el.likes;

      // Like
      likeBtn.addEventListener("click", () => {
        likes++;
        likeCount.textContent = likes;
      });

      // Dislike
      dislikeBtn.addEventListener("click", () => {
        if (likes > 0) {
          likes--;
          likeCount.textContent = likes;
        }
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.log("error", error);
  }
}

loadProducts();
