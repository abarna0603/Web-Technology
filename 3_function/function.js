console.log("function in javascript");
// !  how to create a function
// ! 1. name function

function display() {
    console.log("I am display function");


}
display()
display()
display()
// ! function with parameter
function add(a, b) {
    // console.log(`the addtion of ${a} and ${b} is ${a + b}`);  string inter collection

}
add(20, 30)
add(300, 5000)

// !function with return
function multiply(a, b) {
    return a * b;

}
let res = multiply(13, 4)
console.log(res);

console.log(multiply(35, 5));

// second method of method call for my own
function mul(a,b) {
    console.log(a*b);
    
}
mul(5,5)

// !swaping of two number by using function
function swaping(a, b) {
    console.log("before swaping");
    console.log(`a value is:${a}`);
    console.log(`b value is:${b}`);

    let temp = a
    a = b
    b = temp;
    console.log("after swaping");
    console.log(`a value is:${a}`);
    console.log(`b value is:${b}`);
}
swaping(34, 98)

// !2 annonymous function
// the function does not have any name is called annonymous function.
// !3.function with expression

let hello = function () {
    console.log("hello how are you");

}
hello()

// ! odd or even function
let ab = function (a) {
    if (a % 2 == 0) {
        console.log(`${a} is a even number`);
    }
    else {
        console.log(`${a} is a odd number`);

    }
}
ab(9)
ab(20)

//  !4.Arrow Function
 let array=(a,b)=>{  //=> -fater
    console.log(a-b);
    
 }
 array(20,10)
//  sir
let sub = (a, b) => {
    return a - b
}
let res2 = sub(50, 10)
console.log(res2);

// power identifiy (2^3)
let pow = 1; //2 ,4,8
let power = (b, e) => {
    for (let i = 1; i <= e; i++) {
        pow = pow * b
    }
}
power(2, 3)
console.log(pow);

// !5.Nested  Function
// one function call another function
let outer = () => {
    console.log("I am outer function");
    let inner = () => {
        console.log("I am inner function");

    }
    inner()
}
outer()

// ! what is lexical scopping ??
// in nested function ,inner function can access all the properties of the outer function but the outer function can't access the properties of the inner function. it is called Lexical Scopping

let parent = () => {
    let a = 10
     console.log(`The value of a is ${a}`)
    
    let child = () => {
        let b = 20
        console.log(`The value of a is ${a}`)
        console.log(`The value if b is ${b}`)
    }
    // console.log(b)
    child()
}
parent()


// ***! 6. Higher order function ,callback function.
//  any function that takes another function as parameter is called Higher order Function.
// the function is sent to the higher-order-function as parameter is called callback function

let hi =()=>{
    console.log("I am hi function...");
    
}
let hello2 =(a)=>{
    console.log("I am hello function");
    a()

    
}
hello2(hi)

hello2(()=>{
    console.log("I am callback funtion");
    
});

// ! 7.IIFE  (immediate invoke function expression) 

(
    function(a,b)
    {
        console.log("hello how are you");
        console.log(a+b);
        
    }
)(30,70);


let calculate=(q,p)=>q*p
let amount=calculate(3,400)
console.log(amount)


