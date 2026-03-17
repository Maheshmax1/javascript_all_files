function win(msg){
    console.log("success")
}
function loss(msg){  
    console.log("losses")
}

var player = false
const p = new Promise ((resolve,reject)=>{
    // console.log("start")
        if (player){
            resolve()
            // console.log("ok")
        }
        else{
            reject()
            // console.log("no")
        }
    }
)

.then(win).catch(win)
