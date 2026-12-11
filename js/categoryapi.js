
var categories = undefined

fetch("https://dummyjson.com/products/categories")
.then((res)=>{
    return res.json()
})
.then((data)=>{
    console.log(data.length)
    categories = data
})

console.log(categories)