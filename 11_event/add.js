let  stuForm=document.getElementById("stuForm")
console.log(stuForm);

stuForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    let a=parseInt(document.getElementById("a").value)
    let b=parseInt(document.getElementById("b").value)
     console.log(a+b);
    
     let output=document.querySelector(".output")
     output.innerHTML=`<h1> the addition of ${a} and${b} is${a+b}</h1>`
     console.log("Added");
     
    
})

let select=document.querySelector("select")
select.addEventListener("change",(e)=>{
    let color=e.target.value
    console.log(color);
    let outer=document.querySelector(".outer")
    outer.style.backgroundColor=color
    
})




