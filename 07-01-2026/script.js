// var x="15";
// var y=parseInt(x)
// console.log(y)

// var a= 1000;
// var b=String(a)
// console.log(b)


// var a= 22/7
// console.log(parseInt(a))
// console.log(parseFloat(a))

// function areOfRectangle(length,breath){
//     let area = length * breath
//     return area
// }
// console.log(areOfRectangle(20,30))


// function perimeterOfRectangle(length,breath){
//     let perimeter = 2 * (length+breath)
//     return perimeter
// }
// console.log(perimeterOfRectangle(5,10))

// function expresion
// let perimeterOfRectangle = function(length,breath){
//     let perimeter = 2 * (length+breath)
//     return perimeter
// }
// console.log(perimeterOfRectangle(5,10))

//arrow function
let perimeterOfRectangle = (length,breath) =>{
    let perimeter = 2 * (length+breath)
    return perimeter
}
console.log(perimeterOfRectangle(5,10))