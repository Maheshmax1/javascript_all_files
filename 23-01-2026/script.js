// const Products = [
//   {
//     id: "S01",
//     name: "ErgoChair Pro",
//     category: "Furniture",
//     price: 299,
//     stock: 12,
//     rating: 4.8,
//     tags: ["office", "ergonomic"],
//   },
//   {
//     id: "E05",
//     name: "UltraWide Monitor",
//     category: "Electronics",
//     price: 450,
//     stock: 5,
//     rating: 4.5,
//     tags: ["tech", "gaming", "work"],
//   },
//   {
//     id: "K12",
//     name: "AirFryer 3000",
//     category: "Kitchen",
//     price: 120,
//     stock: 0,
//     rating: 4.2,
//     tags: ["home", "cooking"],
//   },
//   {
//     id: "E09",
//     name: "Noise-Canceling Buds",
//     category: "Electronics",
//     price: 199,
//     stock: 25,
//     rating: 4.7,
//     tags: ["tech", "music", "travel"],
//   },
//   {
//     id: "S15",
//     name: "Standing Desk",
//     category: "Furniture",
//     price: 550,
//     stock: 8,
//     rating: 4.9,
//     tags: ["office", "work"],
//   },
//   {
//     id: "K02",
//     name: "Espresso Machine",
//     category: "Kitchen",
//     price: 850,
//     stock: 3,
//     rating: 4.6,
//     tags: ["home", "coffee"],
//   },
//   {
//     id: "E11",
//     name: "USB-C Hub",
//     category: "Electronics",
//     price: 45,
//     stock: 50,
//     rating: 4.0,
//     tags: ["tech", "accessory"],
//   },
// ];

// // Check the below questions and implement the logic:

// // - Create an array of products that have a stock of 0 (for the warehouse team).

// // const outStock = Products.filter((eachStock) =>{
// //     return eachStock.stock ===0;
// // });
// // console.log(outStock)

// // - Find all products in the "Furniture" category that are priced above $300.

// // console.log(
// //     Products.filter((eachStock)=>{
// //         return eachStock.category =="Furniture" && eachStock.price >300
// //     })
// // );

// // - Create an array of strings that only contains the product names and their prices formatted as: `ErgoChair Pro` - `$299`.
// // const productNameAndPrice = Products.map((eachStock) =>{
// //         return `${eachStock.name} - ${eachStock.price}`
// // })
// // console.log(productNameAndPrice)

// // - Create an array containing only the tags array for each product, but convert all tags to UPPERCASE.
// // const productTags = Products.map((eachTag => eachTag.tags.map(tag => tag.toUpperCase()) ))
// // console.log(productTags)
// //  const productTags = Products.map((eachTag)=>{
// //     return eachTag.tags.toUpperCase()
// //  })
// //  console.log(productTags)
// // const productTags = Products.map(product =>
// //   product.tags.map(tag => tag.toUpperCase())
// // );

// // console.log(productTags);

// // - Calculate the total dollar value of the entire warehouse `(sum of price * stock for all items)`

// // const productTotal = Products.reduce((eachStock)=>{
// //          return eachStock.price * eachStock.price
// // })
// // console.log(productTotal)

// // const totalValue = Products.reduce((total, product) => {
// //   return total + (product.price * product.stock);
// // }, 0);

// // console.log(totalValue);

// // - Filter for products that include the tag "work".

// const productTags = Products.filter(
//   (p) => p.tags.filter((tag) => tag === "work").length > 0,
// );
// console.log(productTags);


const siteSettings = {
    theme: 'dark',
    currency: 'USD',
    language: 'English',
    showNotifications: 'true',
    itemsPerPage: '20',
    version: '1.2.0'
};

// Check the below questions and implement the logic:

// - Create a new object where the keys become the values and the values become the keys

// let output=[]
// for (let key in siteSettings){
//     output[siteSettings[key]] = key;
// }
// console.log(output)

// - Write a function called `hasKey(obj, keyName)` that returns `true` if a key exists in the object, without using a `for...in` loop.

function hasKey(obj, keyName) {
  return keyName in obj;
}
console.log(hasKey(siteSettings,"language"))


// - Create a function `removeSetting(obj, keyToRemove)` that returns a new version of the object with that specific key deleted.


// - Capitalize all the key names in the object.





