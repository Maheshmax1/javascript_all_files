const bookList = [
  {
    name: "Charlotte's web",
    poster:
      "https://cdn.britannica.com/64/103064-050-295C6879/Charlottes-Web-EB-Garth-Williams.jpg",
    rating: 8.8,
    summary:
      "The novel tells the story of a livestock pig named Wilbur and his friendship with a barn spider named Charlotte. When Wilbur is in danger of being slaughtered by the farmer, Charlotte writes messages praising Wilbur in her web in order to persuade the farmer to let him live.",
  },
  {
    name: "Attitude is everything",
    poster: "https://miro.medium.com/max/1400/1*ItFOYfi8Dyy0yj9n1SE8uQ.jpeg",
    rating: 8.1,
    summary:
      "Attitude, In psychology, a mental position with regard to a fact or state. Attitudes reflect a tendency to classify objects and events and to react to them with some consistency. Attitudes are not directly observable but rather are inferred from the objective, evaluative responses a person makes.",
  },
  {
    name: "The Secret",
    poster: "https://m.media-amazon.com/images/I/81fdQIY6ykL.jpg",
    summary:
      "There's no secret to The Secret. The book and movie simply state that your thoughts control the universe. Through this “law of attraction” you “manifest” your desires. “It is exactly like placing an order from a catalogue",
    rating: 8.8,
  },
  {
    name: "Discover Your Destiny",
    rating: 8,
    summary:
      "'Discover Your Destiny' is a story about enlightenment of Dar Sanderson, who is an incredibly ambitious executive. The book throws light on the fact that 'happiness and harmony can never be achieved and assured by SUCCESS'. Dar is an achiever in almost every aspect of life, yet he is void from the inside.",
    poster: "https://m.media-amazon.com/images/I/61t18yWH5qL.jpg",
  },
  {
    name: "The 5 AM Club",
    poster: "https://m.media-amazon.com/images/I/71zytzrg6lL.jpg",
    rating: 8.6,
    summary:
      "In The 5 AM Club: Own Your Morning. Elevate Your Life, he uses a fictitious story about a billionaire mentor teaching a struggling artist and an entrepreneur about the importance of waking up early to show how revolutionary it is for success.",
  },
  {
    name: "Atomic Habits",
    poster: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
    rating: 8,
    summary:
      "Atomic Habits is the definitive guide to breaking bad behaviors and adopting good ones in four steps, showing you how small, incremental, everyday routines compound into massive, positive change over time.",
  },
  {
    name: "I Can Do It",
    poster: "https://images-na.ssl-images-amazon.com/images/I/81T3L1yTJwL.jpg",
    rating: 9,
    summary:
      "Hay shows you that you “can do it”—that is, change and improve virtually every aspect of your life—by understanding and using affirmations correctly. Louise explains that every thought you think and every word you speak is an affirmation. Even your self-talk, your internal dialogue, is a stream of affirmations.",
  },
];

document.body.style.backgroundColor = "white";
document.body.style.padding = "20px";

// the html h2 calles here
const title = document.querySelector("h2");
title.style.textAlign = "center";

// the html container called here
const container = document.getElementById("book_list");
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(3,1fr)";
container.style.marginBottom = "40px";
container.style.gap = "20px";

// function renderBookList(books) {

//   books.forEach((book) => {
//     const card = document.createElement("div")
//     card.style.width = "400px"
//     card.style.height="fit-content"
//     card.style.border="1px solid black"
//     card.style.boxShadow="2px 2px 0px 2px rgba(46, 41, 41, 1)"
//     card.style.padding="10px"
//     card.style.overflow = "hidden";
//     card.style.borderRadius = "10px";
//     card.style.textWrap="wrap";

//     const img = document.createElement("img")
//     img.src = book.poster
//     img.style.width = "400px"
//     img.style.height="400px"
//     img.alt = book.name

//     const content = document.createElement("div")
//     content.style.padding = "10px"
//     content.style.display="grid"
//     content.style.gridTemplateColumns="repeat(2,1fr)"
//     // content.style.border="1px solid black"

//     const name = document.createElement("h2")
//     name.textContent = book.name

//     const rating = document.createElement("p")
//     rating.textContent = `Rating: ${book.rating ?? "N/A"}`
//     rating.style.marginLeft="100px"
//     rating.style.color="red"

//     const summary = document.createElement("p")
//     summary.textContent = book.summary

//     content.append(name, rating)
//     card.append(img, content, summary)
//     container.appendChild(card)
//   })
// }

// Print books with rating above 8
// Show book name and rating.

// renderBookList(bookList)

// function renderBookList(books){
//     books.forEach(book => {

//         if (book.rating >= 8){
//             const rating = document.createElement("p")
//         rating.innerText=book.rating

//         container.appendChild(rating)

//         }

//     });

// }
// -------------------------------------------------------------------------------------------------

// Find all books without rating
// Some books may miss rating.

// renderBookList(bookList)

// function renderBookList(books){
//     books.forEach(book => {
//         if (book.rating === ""){
//             const names = document.createElement("div")
//             names.innerText=book.name

//             container.appendChild(names)

//         }

//     });
// }

// -------------------------------------------------------------------

// Print only posters
// Display all poster URLs.

// renderBookList(bookList)

// function renderBookList(books){
//     books.forEach(book => {
//         const image = document.createElement("img")
//         image.src = book.poster
//         image.style.width="300px"

//         container.appendChild(image)

//     });
// }

// ----------------------------------------------------------------------

// Find the highest rated book
// Print book name and rating.




// let max = 0;
// let bookName = ""
// function renderBookList(books) {
//     books.forEach((book) => {

//         if (book.rating > max) {
            
//             max = book.rating
            
//         }
        
//     });
//     container.innerHTML=`<h1>${max}</h1>`
// }

// renderBookList(bookList);

// --------------------------------------------------------------------
// renderBookList(bookList);

// function renderBookList(books){
//     books.forEach(book => {
//         let div= document.createElement("div")
//         let temp ="";
//         temp+=book.name
//         div.innerText=temp
//         div.style.color="red"

        

//         container.appendChild(div)

        
//     });
// }

// ----------------------------------------------------------------------------------------------------------------



