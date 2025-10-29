// ! how to declare string
let str1 = "first string"
let str2 = 'second string'
let str3 = `third string`
console.log(str1);
console.log(str2);
console.log(str3);


console.log(typeof str1);
console.log(typeof str2);
console.log(typeof str3);

// ! how to know the length of the string

console.log(str1.length);

// ! 1.toUpperCase()
// this method is used to convert any string into Uppercase and it will return one new string
let myName = "abarna"
let upper = myName.toUpperCase()
console.log(myName.toUpperCase())
console.log(upper);
console.log(myName);

// ! 2.toLowerCase()
let address = "CHENNAI"
console.log(address.toLowerCase())
let lower = address.toLowerCase()
console.log(lower)
console.log(address);

// !3.indexof()

// it is used to know the index of the given charachter from the string.
//  it will take the first occurance of the given character.
//  if the character is not present it will give -1

console.log(address.indexOf("N"));  //3
console.log(address.indexOf("n"));  //-1

//  ! 4.lastIndexof()

// this method will give the last occurance index number of the given character from the string.
console.log(address.lastIndexOf("N"));

// !5.charAt()
// it is used to know the character present in the given index
console.log(address.charAt(3));

// !6.includes()
// this method is used to know whether the given string is present or not.
//  if it is present it will return true otherwise it will return false.
let msg = "hello how are you"
console.log(msg.includes("hello"));

// !7. trim()
// it is used to remove whitesplces form both the sides of the string and it will return new string.
let mobilname = " samsung "
console.log(mobilname.trim());
console.log(mobilname.trimStart());
console.log(mobilname.trimEnd());





// !8. split()
// this methodes is used to convert any string into array.
let wish = "good morning everyone"
let arr = wish.split(" ")   //it take one one word like 'good' 'moring' 'everyone'

console.log(wish.split()); //here only one element will be present //'good morning'
console.log(wish.split("")); // character array ex: 'g',''o','o','d',

console.log(arr);   

// !9. replace()

// it is used to replace one string with another string.
// it will replace only the first occuratnce of the given string.

let information = "I am from kumbakonam"

let replacedstr = information.replace("a", "@")

console.log(replacedstr);



//!10. Replace all
// it will replace all occurances of the given string

let replace2 = information.replaceAll("a", "@")
console.log(replace2);

//!11. concat()

let adding = "good afternoon"
let username = "virat"
let newstr = adding.concat(" ", username, " ", "how are you")
console.log(newstr);


//! 12. slice()
// it is used to extract one string from another string.
// it will take two paramaters(starting index, end index)
// it will not take a end index

let str5 = "hello how are you"
console.log(str5.slice(1, 4)); //ell
console.log(str5.slice(6)); //how are you

console.log(str5.slice(-7, 0)); // it will not give answer
console.log(str5.slice(-3)); //you
console.log(str5.slice(-3, -1)); // answer is :yo
console.log(str5.slice(-5, 0)); // no answer 


//! 13.substring
// it is used to extract one string to another sting
// we can't give nagative value 
console.log(str5.substring(1, 4));
console.log(str5.substring(6));
console.log(str5.substring(-3));
console.log(str5.substring(4, 1));


// !14.string Interpolation

let num1 = 10;
let num2 = 20;
let add = num1 + num2
// the adding of 10 and 20 is 30

console.log(`the adding of ${num1} and ${num2} is ${add}`);
console.log(` the subtractionn of ${num1} and ${num2} is ${20 - 10}`);


















