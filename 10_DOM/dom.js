// DOCUMENT OBJECT MODEL
// ! how to target elements

// target by the id
let logo=document.getElementById("logo")
console.log(logo);


// target by the class
let boxes =document.getElementsByClassName("box")
console.log(boxes);

let secondBox=boxes[1]
console.log(secondBox);


//  target b the tagName
let lists=document.getElementsByTagName("li")
console.log(lists);
let Contact=lists[2]
console.log(Contact);

let login=document.getElementsByClassName("btm")
console.log(login[0]);

// document.queryselector

let logo2=document.querySelector("li")
console.log(logo2);

let li=document.querySelector("li")
console.log(li);

let firstBox=document.querySelector(".box")
console.log(firstBox);
let b=document.getElementsByClassName("box")
console.log(b[0]);


// document.querySelectorAll()
let boxess=document.querySelectorAll(".box")
console.log(boxess);
console.log(boxess[1]);


// ! inerrText ,innerHTML

console.log(secondBox.innerText);
console.log(secondBox.innerHTML);


let thirdBox=boxes[2]
console.log(thirdBox);
thirdBox.innerHTML="<h2>Iam box 3from js</h2> <p>heello iam box of js</p>"

// ! how to style
 let loginBtn=document.querySelector(".btm")
 console.log(loginBtn);

 loginBtn.style.backgroundColor="red"
 loginBtn.style.padding="10px"
 loginBtn.style.color="white"
 
// ! how to add or remove the class let section=document.querySelector("section")
 console.log(section);

section.classList.add("con2")
console.log(section.classList);
// section.classList.remove("con2")


// !how to create element

let button= document.createElement("button")
button.innerText="button from js"
button.style.backgroundColor="green"
button.style.color="white"


// section.after(button)
// section.before(button)
// section.append(button)
section.prepend(button)


let footer=document.createElement("div")
 footer.classList.add("footer")
 footer.innerHTML="<p>©footer form js</p>"
//  footer.style.backgroundColor="black"
//  footer.style.color="white"

 section.after(footer)

 
