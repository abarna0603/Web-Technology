// let a=10;
// let b=a;
// b=15
// console.log(a,b);


// let obj={
//     name:"MS Dhoni",
//     role:"wk",
//     domestic:{
//         ipl:"csk",
//         international:"india",
//         ranji:"Ranchi",
//     }
// };

// let obj2=obj; //reference copy it means if we change the obj2 it will afect the obj even if it is original
// obj2.name="virate" //like this so to over come we use shadow copy
// console.log(obj2);


// console.log(obj);
// shadow copy 

// we can achive two ways
// 1.shallow copy
// 2.deep copy

// let obj3={...obj}  //shallow copy in this cpoy also have disadvantage if the first level object we chnange it does't affect but nested object we change it will affect hole object include first object
//  obj3.name="virate";
//  obj3.domestic.ipl="pune"
// console.log(obj3);
// console.log(obj);
// let obj4=Object.assign({},obj); //shallow copy

// obj4.name="rohit";
// console.log(obj4);
// console.log(obj);

// 1.json
// let obj5=JSON.parse(JSON.stringify(obj));//deep copy has two way it is first
// obj5.name="virate";
// obj5.domestic.ipl="rcb";
// console.log(obj5);
// console.log(obj);

// 2.structuredclone

// let obj6=structuredClone(obj)
// obj6.name="rohit"
// obj6.domestic.ipl="mi"
// console.log(obj6);
// console.log(obj);
// ! seprete operate
// ...-> seprete opertate it use for copy and merge
// it use for merge the more object
// let obj = {
//     name: "msd",
//     ipl: "csk",
// }
// let obj2 = {
//     age: "43",
// }
// let obj3 = {
//     ...obj,
//     ...obj2,
// }

// console.log(obj3);

// let arr = [1, 2, 3]
// let arr2 = [4, 5, 6]
// let arr3 = [...arr, ...arr2] //merging the array
// let arr4 = [...arr]  //copy the array
// console.log(arr3);
// console.log(arr4);

// function abc(a, b, c) {
//     console.log(a, b, c);

// }
// abc(...arr)  //if we want to unback the element we go for seperate operater


// let obj = {
//     name: "msd",
//     age: "43",
//     ipl: "csk",
//     international: "india",
//     role: "wk",
// }
//  ret operater if we want back array and object we use this operator

// let { age, ipl, ...xyz } = obj; //...-> while declare we use rest operater while assing we use for sepreet opretor
// console.log(age);
// console.log(ipl);
// console.log(xyz);


// let arr = [1, 2, 3, 4, 5, 6];  //in this we use ret opertor for remaing value should packing
// let [a, b, c, ...arr2] = arr
// console.log(a, b, c);

function abc(...xy){
  console.log(xy);
  
}
abc(10,20,30,40,50)



