let main=document.querySelector("main")
let getData=async()=>{
    try {
        let res=await fetch("https://api.github.com/users")
    let data=await res.json()
    // console.log(data);
    

    data.map((ele)=>{
        let div=document.createElement("div")
        div.classList.add("card")
        console.log(ele);
        div.innerHTML=`
        <img src= ${ele.avatar_url}
        <h3>name:${ele.login}</h3>
        <h3>id:${ele.id}</h3>
        <h3>url:${ele.url}</h3>`
        main.append(div)

    })
    } catch (err) {
        console.log(err);
        
    }

}
getData()

let clearScreen=()=>{
    document.getElementsByTagName("input").value
}