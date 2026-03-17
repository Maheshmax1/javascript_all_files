

// let marks = [88, 98, 87, 91, 74];
// // to find the total marks using reduce method
// let totalMarks = 0;
// totalMarks = marks.reduce((acc, element) => {
//     let temp = acc + element;
//     return temp;
// }, 0);
// console.log(totalMarks)

// let temperature=[87,91,85,84,89];
// let maxTemp=0;

// maxTemp = temperature.reduce((acc,element) =>{
//     if(element>acc){
//         return element;
//     }else{
//         return acc;
//     }
// },temperature[0]
// );
// console.log(maxTemp)

// let numbers = [55,57,0,67,9,0,90]

// let res= numbers.filter((n)=>{
//     if (n!=0){
//         return n
//     }
// })
// console.log(res)
// first problem





// let num =[3, 7, 12, 18, 21]
// let res= num.filter((n)=>{
//     if (n%3 ==0){
//         return n
//     }
// }
// )
// console.log(res)


// let names=["Arun", "Kumar", "rithvik"];
// let newRevisedNames = names.map((n)=>{
//     let newName = ("Mr."+n)
//     return newName
// }
// )
// console.log(newRevisedNames)

//third problem

// let ages = [12, 18, 21, 14, 25, 16, 30]

// let result = ages.filter((a)=>{
//     if (a>=18){
//         return a
//     }
// })
// console.log(result)


// user
// login
// products
let myProduct = {
    name: 'blue denim jean',
    productId: 100,
    price: 2500,
    description: 'test',
    availability: true
};
// print entire object
console.log(myProduct);
// print the description value alone
// ?? option 1
console.log(myProduct['description']);
// !! option 2
console.log(myProduct.description);
// print only the keys
console.log(Object.keys(myProduct));
for (let key of Object.keys(myProduct)) {
    console.log(key);
}
// print only the values
console.log(Object.values(myProduct));
for (let value of Object.values(myProduct)) {
    console.log(value);
}

console.log(myProduct.name)







