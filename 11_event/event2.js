let display=()=>{
    alert("btn clicked...")
}

let btn2=document.querySelector(".btn2")
console.log(btn2);

btn2.addEventListener("click",()=>{
    alert("btn2 is clicked")
})

let cards=document.getElementsByClassName("card")
  
cards[1].addEventListener("click",()=>{
     cards[1].innerHTML=cards[0].innerHTML
    cards[0].innerHTML=""
    
})

cards[0].addEventListener("click",()=>{
    cards[0].innerHTML=cards[1].innerHTML
    cards[1].innerHTML=""
})

let section=document.querySelector("section")
section.addEventListener("mouseover",()=>{

    section.style.backgroundColor="pink"
})
section.addEventListener("mouseleave",()=>{

    section.style.backgroundColor="aquamarine"
})

// ! keybord event
let inp1=document.getElementById("inp1")
 inp1.addEventListener("keypress",()=>{
    console.log("key has pressed");
    
 })

 inp1.addEventListener("keyup",(e)=>{
    console.log(e.target.value);
    console.log("key up event occured");
    
    let output=document.querySelector(".outer")
    output.innerText=e.target.value
 })



