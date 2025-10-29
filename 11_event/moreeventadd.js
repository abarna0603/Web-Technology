let btn=document.querySelector("button")
//  btn.addEventListener("click",()=>{
//     console.log("Button clicked");
    
//  })
//  btn.addEventListener("click",()=>{
//     console.log("how are you");
    
//  })

//  btn.addEventListener("click",()=>{
//     console.log("how was a date?");
    
//  })


 let counter=0;
 let fn1=()=>{
    counter++
    console.log("Button clicked");
    
 }
 if(counter>5){
    btn.removeEventListener("click",fn1)
 }
 btn.addEventListener("click",fn1)
 
 btn.addEventListener("click",()=>{
    console.log(counter);
    console.log("how are you?");  
 })

 btn.addEventListener("click",()=>{
    console.log("how was the date");
    
 })
