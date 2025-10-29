let show=()=>{
    let now =new Date()
    let inner=document.querySelector(".inner")
    //  console.log(inner);
    
     let t=now.toLocaleTimeString()
     inner.innerHTML=`<h1>${t}</h1>`
}


show()

setInterval(show,1000)
// !   Math Object 


console.log(Math.sqrt(16))  
console.log(Math.pow(5,2))

console.log(Math.ceil(9.6))
console.log(Math.ceil(9.2))

console.log(Math.floor(9.3))
console.log(Math.floor(9.9))


console.log(Math.round(9.6))
console.log(Math.round(9.4))


console.log(Math.min(2,3,4))
console.log(Math.max(2,3,4))


console.log(Math.floor( Math.random() * 100))











 