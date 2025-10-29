console.log("Iam external javascript");
/*log[] key*/

// how may ways we can declare variable ??

// ! 1.let
//! let  keyword-> re declaration is not possible
// if  ->let a then again  let a is not possiblee

let myName               //variable declaration
myName = "virat"      //variable initialization
let myAge = 35           //variable declaration and initialization
console.log(myName);
console.log(myAge);

//  ! 2.var
var phNo = 9876543211;
var city
city = "chennai"
console.log(phNo);
console.log(city);

//!  var  keyword -> re declaration is possible

// !  3.const
// re declaration  not possible
// declare and initialzation are in same line
const aadharNo = 23247643534115
console.log(aadharNo);

//! datatypes

// ! 1.primitive
// ? i> number
let eid = 2112
let salary = 10000.50
// ! typeof
//typeof operator is used to know the datatype of the variable.
console.log(eid);
console.log(typeof eid);   
// ? ii> String
let emp1 ="abarna"
let emp2 ='rani'
let emp3 =`gill`   // simple `````  -> is called backticks


console.log(typeof emp1);
console.log(typeof emp2);
console.log(typeof emp3);

//?   iii> boolean
let isMarried = false
console.log(typeof isMarried);
let hasChild = true
console.log(typeof hasChild);

// ? iv> undefined
//  any variable declared but not initialized , is called undefined
// typeof undefined is undefined.
let empPhno
console.log(typeof empPhno);

// ? 5.null
// variable initialized is null
//  typeof null is object.
let empSal = null
console.log(typeof empSal);

// ? 6.bigint

let count = 2n
console.log(count);
console.log(typeof count);


//! non primitive datatype
//Array
//function
// object

// ? 1.Array
let arr =[10,"san",true,undefined,[30,40]]
console.log(arr)

// ? 2.function 
function display() {
    console.log("I am dispaly function..");
    
}
display()

// ? 3. object
let student ={
    sname:"abarna",
    age:22,
    location:"chennai"

}
console.log(student);

// ! variable hoisting

// if we are accessing any variable before its declarion ,and the variable has declared by var  keyword then this declaration part will be moving to the top  and it will give the output as undefined .it is called variable hositing
// variable hoisting is possible for only var keyword not for let and const.
console.log(a);
var a=30;



if (true) {
    let b=20
    const c=30
    var d=40
    console.log("insie if block");
    console.log(b);
    console.log(c);
    console.log(d);
}
  console.log("outside if block");
//  console.log(b);
// console.log(c);
console.log(d);



  


















