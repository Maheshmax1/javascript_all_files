// marks=[5,10,15,20,25]

// let myRevisedMarks=marks.map((m)=>{
//     let newMarks=m+5;
//     return newMarks
// }
// )
// console.log(myRevisedMarks)

// fruits=["apple","banana","orange"]

// let newRevisedFruits =fruits. map((f)=>{
//     let newFruit = (f.toUpperCase())
//     return newFruit
// }
// )
// console.log(newRevisedFruits)

// // let number = ["90", "33", "17"];

// // let newRevisedMarks = number.map((n) => {
// //     let newMarks = parseInt(n);
// //     return newMarks;
// // });

// // console.log(newRevisedMarks); 

// let number = ["90", "33", "17"];

// let max = parseInt(number[0]);

// for (let i = 1; i < number.length; i++) {
//     let current = parseInt(number[i]);
//     if (current > max) {
//         max = current;
//     }
// }

// console.log(max); 

 
let numbers = [55,57,0,67,9,0,90]

let res= numbers.filter((n)=>{
    if (n!=0){
        return n
    }
})
console.log(res)











