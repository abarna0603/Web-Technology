let getData= async (city)=>{
    try{
  let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=909984039ef132ccabadcdaac35a5c26&units=metric`);
  let data=await res.json()
  
  let location=document.querySelector(".location")
  location.innerText=data.name
  let temp=document.querySelector(".temp")
  temp.innerText=data.main.temp
  
  console.log(data);
}
catch(err)
{
    let main=document.querySelector(`main`)

}
}
getData("")


