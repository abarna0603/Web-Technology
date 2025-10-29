let count=0
let intex=document.getElementById("b")
let b1=document.getElementById("b1")
let b2=document.getElementById("b2")
let c1=document.getElementById("count")

intex.addEventListener("click",()=>{
    count++
   c1.textContent=count
//    document.querySelector("h2").innerText='count increase ${count}'


})
b2.addEventListener("click",()=>{
    count--
   c1.textContent=count


})
b1.addEventListener("click",()=>{
    count=0
    c1.textContent=count
})
