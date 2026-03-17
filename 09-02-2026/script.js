//6. Summing Array Elements
// Write a program to sum all elements of an array of numbers and print the result. 

// let arr = [5, 10, 15, 20, 25, 30, 35, 40];

// let res = 0;

// arr.forEach(el => {
//     res += el;
// });

// console.log( res);

//7. Using `for...of`   
//    Write a program that uses the `for...of` loop to print each element in an array of strings.

// let fruits = ["Apple", "Banana", "Mango", "Orange"];

// for (fruit of fruits){
//     console.log(fruit)
// }

// 8. Using `forEach()`  
//    Write a program that uses the `forEach()` method to print each element in an array of integers.

// let numbers = [10, 20, 30, 40, 50];

// numbers.forEach((num)=>{
//     console.log(num)

// })

// 9. Filter Odd Numbers  
//    Create an array of 10 numbers. Write a program to filter out only the odd numbers and print them.

// let number =[1,2,3,4,5,6,7,8,9,10]

// number.filter(function(num){
//     if (num % 2 ==1){
//         console.log(num)
//     }
// })

// 10. Mapping Array to Double Values  
//     Write a program that multiplies each element of an array by 2 using `map()` and prints the new array.

// let numb = [10, 20, 30, 40, 50];

// let double = numb.map((el) => {
//     return el * 2;
// });

// console.log(double)

// 11. Reverse an Array  
//     Write a program that reverses an array using the `reverse()` method and prints the reversed array.

// let arr = [10, 20, 30, 40, 50];

// let reversedArr = arr.reverse();

// console.log(reversedArr);

// 12. Array of Squares  
// Write a program that takes an array of numbers and creates a new array with the square of each number using the `map()` method.



let array = [2,3,4,5,6,7,8]

let output = array.map((el)=>{
    return el**2
})
console.log(output)