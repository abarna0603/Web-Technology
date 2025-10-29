let ol= document.querySelector("ol")

let products=[]
let display=(data)=>{
    ol.innerHTML=" "
     data.map((ele)=>{
        let li=document.createElement("li")
        li.innerText=ele.title
        ol.append(li)
    })
}


 let getData=async ()=>{
  try {
    let f= await fetch("https://fakestoreapi.com/products")
    let data=await f.json()
     products=data
    display(data);
    
  } catch (err) {
    console.log(err);
     }
 }
 getData()


 let search=document.querySelector("input")
 search.addEventListener("click",()=>{
    let value =document.querySelector("input").value.toLowerCase()
    console.log(value);
    let filterp=products.filter((ele)=>{
      return ele.title.toLowerCase().includes(value)
    })
    
  console.log(filterp);
  display(filterp)
  
 })