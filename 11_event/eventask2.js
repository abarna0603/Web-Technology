let btn=document.querySelector("button")
let form=document.querySelector("form")
btn.addEventListener("click",()=>{
    let div=document.createElement("div")
    form.appendChild(div)
    let itemLable=document.createElement("label")
    itemLable.innerText="Iteam";
    div.appendChild(itemLable)
   
    let itemInput=document.createElement("input")
    itemInput.setAttribute("placeholder","Enter item")

    div.appendChild(itemInput)

     let QuantityLable=document.createElement("label")
    QuantityLable.innerText="Quantity";
    div.appendChild(QuantityLable)

    let QuantityInput=document.createElement("input")
    QuantityInput.setAttribute("type","number")
   QuantityInput.setAttribute("placeholder","Enter Quantity")

    div.appendChild(QuantityInput)

     let PriceLable=document.createElement("label")
    PriceLable.innerText="Price";
    div.appendChild(PriceLable)

    let PriceInput=document.createElement("input")
    PriceInput.setAttribute("type","number")
   PriceInput.setAttribute("placeholder","Enter price")

    div.appendChild(PriceInput)


   
})

