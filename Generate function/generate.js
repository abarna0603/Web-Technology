function * abc(){
    console.log("hi i am generate function");
    yield 50
    console.log("hello");
    yield 100
    console.log("bye");
    
    
}


let genObj=abc();
let first= genObj.next()
console.log(first);
let second= genObj.next()
console.log(second);
let third= genObj.next()
console.log(third);


// console.log(genObj.next());
// console.log(genObj.next());
// console.log(genObj.next());

//past
