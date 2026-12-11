
const names = ["Ananta", "Omkar","Umair"]

let posts = []

function printMessage(name){
    console.log("hello "+ name)
}

function sayGoodbye(name){
    console.log("Bye bye "+ name)
}

function printindex(value,idx){
    console.log(names[idx] + " "+ idx)
}

const printdatatype = (value)=>{console.log(typeof(value))}



// names.forEach(printMessage)
// names.forEach(sayGoodbye)
// names.forEach(printindex)

// names.forEach((value)=>{console.log(typeof(value))})


// posts = fetch("https://dummyjson.com/posts")
// .then((res)=>{ 
//     // console.log(res)
//     data =res.json()
//     return data})
// .then((data)=>{
//     // console.log(data)
//    return data;
// })


let response = await fetch("https://dummyjson.com/posts")
posts = await response.json()
console.log(posts)









