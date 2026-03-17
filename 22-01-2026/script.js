// var input="i love python"
// let result=[]
// for(let i=0;i<=input.length;i=i+1){
//     result=input.split(" ")
    

// }
// console.log(result.length)

//  const swapped = Object.entries(obj).reduce((acc, [key, value]) => {
//   acc[value] = key;
//   return acc;
// }, {});

 let countries ={
    'india':"delhi",
    'japan':"tokyo",

 }

 
//  let output = {};

// for (let key in countries) {
//   output[countries[key]] = key;
// }

// console.log(output);

// for (value in countries){
//     output[countries[value]] = value;

// }
// console.log(output)
let output ={}

for (let key  of Object.keys(countries)){
    let country = key;
    let capital = countries[key]
    output[capital] = country

}
console.log(output)
 




