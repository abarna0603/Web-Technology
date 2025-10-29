let arr=['html','css','js','react','node','express','mangodb']

// !for in loop
// it will give the index
for(let i in arr)
{
    console.log(i,arr[i]);
    
}

// ! for of loop
// it will give all elements
for(let ele of arr)
{
    console.log(ele);
    
}


let ob={
    ob_name:"pen",
    price:20,
    color:"red"
}

for(let key in ob)
{
    console.log(key,ob[key]);
    
}
// !for of loop is not possible in object
// for(let i of ob)
// {
// console.log(i)
// }


   const cricketTeam = [
  {
    name: "Rohit Sharma",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    country: "India",
    runs: 9500
  },
  {
    name: "Virat Kohli",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    country: "India",
    runs: 13000
  },
  {
    name: "MS Dhoni",
    role: "Wicket-Keeper",
    battingStyle: "Right-hand bat",
    country: "India",
    runs: 10500
  },
  {
    name: "Jasprit Bumrah",
    role: "Bowler",
    bowlingStyle: "Right-arm fast",
    country: "India",
    wickets: 150
  },
  {
    name: "Ravindra Jadeja",
    role: "All-Rounder",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Left-arm orthodox",
    country: "India",
    runs: 2500,
    wickets: 200
  }
];

 cricketTeam.map((ele)=>{
    console.log("player name is:",ele.name);
    console.log("battingStyle is",ele.battingStyle);
    console.log("--------------------------------------------------");
    
    
    
 })

 let addNumbers=()=>{
    let a=parseInt(prompt("enter first number"))
    let b=parseInt(prompt("enter second number"))
    alert(a+b)

 }
 addNumbers()



