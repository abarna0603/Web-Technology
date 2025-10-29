let btn=document.querySelector("button");
console.dir(btn);

let handleClick=()=>{
    console.log("clicked");
    
};
btn.onclick=handleClick;
let div=document.querySelector("div");
console.dir(div);

div.innerText

div.onmouseenter=()=>{
    console.log("mouse entered in the div");  
};

div.onmouseleave=()=>{
    console.log("mouse leaved the div");
    
};

div.onclick=()=>{
    console.log("hi how are you");
    
}

