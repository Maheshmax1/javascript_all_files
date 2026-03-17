// let arr =[1,8,3,4,5,7]

// for (let element of arr){
//     console.log(element)
// }
// for (let element in arr){
//     console.log(element)
// }
// for (let i=0; i<arr.length;i=i+1 ){
//     console.log(arr[i])
// }
// var a =[1,2,3];
// var b =[a,b,c];
// var res=[...a,...b];
// console.log(res)


// var userDetail ={
//     name:"tony stark",
//     occupation:"iron man avengers "
// }
// var skills ={
//     tags:["businessman","philantropist"],
//     netwoth:1000000
// }
// var superHero ={
//     ...userDetail,
//     ...skills
// }
// console.log(superHero)

// let user ={name:"john",years:30}
// let result ={...user,isadmin:true}
// console.log(result)
// console.log(result)
// let {name,years} =result;

// console.log(name)
// console.log(years)

const response ={
    username:'john',
    token:"abc123",
    roleID:'admin',
    profile:'manager'

}
// let credentials={}
let {username,token,...myprofile}=response;
console.log(myprofile)
let credentials ={}

