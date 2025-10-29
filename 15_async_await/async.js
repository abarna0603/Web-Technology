



let ol = document.querySelector("ol")


let getData = async () => {


  try {

    let res = await fetch("https://fakestoreapi.com/products")

    let data = await res.json()

    console.log(data)

    data.map((ele) => {
      console.log(ele.title)

      let li = document.createElement("li")

      li.innerText = ele.title

      ol.append(li)
    })

  }

  catch (err) {
    console.log(err)
  }


}

getData()


// why we use for async and await  means  becase when fetch the data it will return promise 
// why we dont want to write becase it has so many then and cathc block that is why we want asy and await.
//  async and await we use if it has some error we can't identify what the error  that is why we use try and catch block
