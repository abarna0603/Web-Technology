setTimeout(() => {
    console.log("i am timer function");  //asyscrones second

    
}, 0);
let myPromise =new Promise((res,rej)=>{
    let a=true;
    if(a){
        return res();

    }
    else{
     return rej()
    }
})
myPromise
.then(()=>{
    console.log("it is resolved from promis");
    
})
.catch(()=>{
    console.log("it is rejected");
    
})
console.log("i am global message"); //syncrones it first read

//js is single  thread
//naturaly syncrone but work as asyncronas
//we evrer callstack enconder any asyncron operation it will call web api it all asyncron operation in this web api has fetch( ), Dom(), setime(),promise().
// in this all method are callback function -> it go call qeue it has two 1.micro task qeue in this has 1/promise,2.fetch
// 2.macro task qeue in this has 1.Dom,2.Timer call back function