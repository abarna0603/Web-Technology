// ! Object 
let student ={
    sname:"abarna",
    age:10,
    ispalyer:false,
    skills:['html','css','javasacript'],
    address:{
        city:"chennai",
        pincode:567878
    },
    work:()=>{
        console.log("sleep eat");
        
    }
}
console.log(student);


// !  how to access
// objectname.key
console.log(`student name is:${student.sname}`);

// !! how to modify
student.age=15
console.log(student);

// ! how to add

student.phno=985764363
console.log(student);

// ! how to  call another object    // use dot operator
console.log(student.address.city);

// ! how to delete

delete student.ispalyer
console.log(student);

// ! methods in Object

// ! 1.Object.key()
// this method is used to return all the key in the form of array.
let keys= Object.keys(student)

console.log(keys);

// !2.Object.values()
// this method is used to return all the values in the form of array.
let values=Object.values(student)
console.log(values);

// !3.Object.entries()

let key_values=Object.entries(student)
console.log(key_values);


// !4.Object.freeze()
// this method is making  the object frozen where we can't add or delete or modify the object.

let ob1={
 name :"pen",
 price:20,
 color:"red"
}
console.log("before freeze");

console.log(ob1);

Object.freeze(ob1)

console.log("after freeze");

ob1.price=30      //modification is not possible
ob1.brand="camilan"  //adding is not possible
delete ob1.color   //delete not possible
console.log(ob1);

// !5.Object.isFrozen()
// it is used to check whether the given object is frozen or not .if it is frozen it will return true not false

console.log(Object.isFrozen(ob1));  //true
console.log(Object.isFrozen(student));  //false


// ! 6.Object.sealed()

//   it is also similar to object.freeze() method,we cannot do delete or add but here we can modify.
let ob2={
    name:"book",
    price:300
}
console.log("before seal");
console.log(ob2);

console.log('after seal');
Object.seal(ob2)

delete ob2.price   //delete is not possible
ob2.chapters=10     //adding is not possible
ob2.price=500   //modification is 

console.log(ob2);


// !7. Object.isSealed()
// it is used to know whether the object is sealed or not.
console.log(Object.isSealed(ob2));

// !ObjectName.hasOwnProperty()
// it is used to know the key is present or not in the object.
// it will return boolen value.
console.log(ob2.hasOwnProperty('price'));
console.log(ob2.hasOwnProperty('chapters'));
// !9.Object.assign()
// in this opertor is used to combine the two object.
let ob3={
    sname:"virate",
    age:10
}
console.log(ob3);

let ob4={
    location:'chennai',
    phno:884723232
}
console.log(ob4);

let combainedOb=Object.assign({},ob3,ob4)   //if the {} operater is not use then console.log(ob3) if we print then it will  give combine object output that is why we give this operator.
console.log(combainedOb);

console.log(ob3);




                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    


