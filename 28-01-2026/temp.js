let coordinates =[34.0522,-118.2437,89];

let  [latitude,longitude,alt]=coordinates

// console.log(latitude)
// console.log(longitude)
// console.log(alt)


// ----------------------------------------------------------------



let user= {
    id:101,
    profile:{
        username:"code_99",
        avatar:"Image.png"
    }
};

// var users=user.profile
    
let  {id , profile}=user
let {username, password}=profile

// console.log(profile)


// ----------------------------------------------------------


const library =[
    {title:'The hobbit',author:'j.r.r.tolkin'},
    { title:'the life', author:'george orwell'}

];

// for (let book in library){
//     console.log(`${book.title} by ${book.author}`)
// }

// -------------------------------------------------------------

const account ={
    id:'usr-12345',
    username:'shutter_bug',
    email:'bug@example.com',
    joined:'2023-01-01'
};

let {id , ...publicInfo} = account
console.log(id)
console.log(publicInfo)

    