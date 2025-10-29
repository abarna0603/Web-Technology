let main=document.querySelector("main")

let getData=async()=>{
try{
let res= await fetch("https://fakestoreapi.com/products")
let data=await res.json()
//  console.log(data);

  data.map((ele)=>{
   
    let div=document.createElement("div")
    div.classList.add("card")
    console.log(ele);
     div.innerHTML=`
     <img src= ${ele.image}>
     <h3>product name : ${ele.title.slice(0,20)}...</h3>
     <h3>price is : ${ele.price}</h3>
     <h3>rating is : ${ele.rating.rate}</h3>
     `
    main.append(div)
    
  })
    }
    catch(err)
    {
        console.log(err);
        
    }
}
getData()