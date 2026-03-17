numbers = [1,2,3,4,5,40]

var printEachNumber = function(n) {
    console.log(n);

}
numbers.forEach(printEachNumber);

for (let i in numbers){
    console.log(numbers[i])
}

for (let num of numbers){
    console.log(num)
}

for (let i =1;i<numbers.length;i=i+1){
    console.log(numbers[i])
}