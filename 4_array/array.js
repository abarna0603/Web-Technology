// mdn for js learn
// ! Array
// Array  is linera datastructure where we can store multiple values in continuous manner.
// in javascript we can store both homogeneous and heterogeneous data in array.
 let arr =[9,"hello",true,undefined,null,()=>{}, [3,4,5,6]
 ]
 console.log(arr);

//  ! how to know the length of array

console.log(arr.length);
// ! how to access element from the array
console.log(arr[1]);

// ! Array methods
// ! 1.push()
// this method is used to add any element at end of the array and it will return the length of the modified array.
let students=["rahul","gill","pant"]

students.push("bumrah")
console.log(students);

// ! 2.pop
// pop method is used to remove the last element of the array and it will return the removed element
let players=["gambhir","dhoni","sachin","yuvraj"]

players.pop()
    console.log(players);
    
// !3.unshift()
// it is uesed for add the element in starting and it will return the length of the modified array.
let serials=["vani rani","chnadralekha"]

serials.unshift("singapennae")
console.log(serials);


// !4.shift()
// it is uesed to remove the satring element of array.
// shift() method is used to remove the first element from the array and it will return removed ellement


let movies=['leo','goat','dj']
movies.shift()
    console.log(movies);
    
// ! 5.includes()
// it is used to check the given elements present or not in the array.
// if it is present return true otherwise it will return false.

console.log(movies.includes("dj"));
console.log(movies.includes("leo"));



// ! 6.indexOf()
// it is used to know the index of the given element.
let webSeries =['loki','dark','breaking bad','money heist']
console.log(webSeries.indexOf('dark'));

        

// ! 7.concat()
// concat()method is used to combaine two or more than two array and it will return one new array.
let arr2=[10,20,30]
let arr3=[40,50,60]
let combinedArr =arr2.concat(arr3,["hello","hi"])

console.log(combinedArr);

// !8.join()
// it is used to convert any array into string.
let charArr=['h','e','l','l','o']
console.log(charArr.join(""));
console.log(charArr.join("@"));

// ! 9.reverse()
// it is used to reverse the array.
// it will modify the orginal array.
// it will return one array that will be in reversed order.
let arr4=[1,2,3,4,5,6,7]
console.log(arr4);
console.log(arr4.reverse());
console.log(arr4);

// ! 10. splice() //slice(slice is used for)
// by using this method we can remove,add and modify the array elements.
// it can take 3 parameters (startIndex,deltecount,replacementVallue)
// this method will modify the original array.
let arr5=[10,20,30,40,50,60,70]

arr5.splice(1,2)
console.log(arr5);

let arr6=[10,20,30,40,50,60,70]

arr6.splice(1,2,500)
console.log(arr6);

let arr7=[10,20,30,40,50,60,70]

arr7.splice(2,0,25)
console.log(arr7);

// ! 1. HigherOrder Array Methods || forEach
// forEach() is higherOrder array method, it is used for traversing the array.
//  it will take one callback function where it can take 3 parameters (element,index,array)
let numbers=[10,20,30,40,50]
numbers.forEach((ele,index,array)=>{
    console.log(ele,index,array);
    
})

// add 100 with all the element

let arr8=[]
numbers.forEach((ele)=>{

arr8.push(ele+100);
    
})
console.log(arr8);


// !2. map()
// map() is higherorder array method ,it is used to traverse the array and we can perform any operation with all elements.
// it can take 3 parameters.
// it will return one new array.
let mappedArr=numbers.map((ele,index,arr)=>{
    // console.log(ele,index,arr)
    return ele+100
})
console.log(mappedArr);

let users=["iyer","virat","rohit"]

let USERS=users.map((ele)=>{
    return ele. toUpperCase()
})
console.log(USERS);
// ! 3.filter()
// filter() is higherorder array method it is used to traverse and check the condition.
// if the condition is matching then it will return that element.
// it can take 3 parameters.
let nums=[5,10,15,20]
let greater=nums.filter((ele)=>{
    return ele>10
})
console.log(greater);

// !4.reduce()
// reduce() is higherOrder array method,it is used to reduce the array into single value.
// it can take 4 prameters(acc,ele,index,arr)
let sum2 =nums.reduce((acc,ele)=>{
    return acc+ele
},0)
console.log(sum2);

let multiply =nums.reduce((acc,ele)=>{
    return acc *ele
},1)
 console.log(multiply);

//  !5.sort()
//  this method is used to arrange the array in ascending or descending order.
// it will take two parameters.
// firstpara-secondpara=>ascending order
// secondpara-firstpara=>descending order
 let arr9=[5,1,4,8,3,7]
let asc=arr9.sort((x,y)=>{
    return x-y
})

  console.log(asc);
  let des=arr9.sort((x,y)=> y-x)
  console.log(des);
  
let arr10=[10,20,30,40,50]
 let max=arr10.filter((ele)=>{
    return ele>30
 })
 console.log(max);
 
 let m=max.map((ele)=>{
    return ele+100
 })
 console.log(m);

 let r=m.reduce((acc,ele)=>{
    return acc+ele
 })
 console.log(r);

 let result = arr10.filter((ele)=>ele>30).map((ele)=>ele+100).reduce((acc,ele)=>acc+ele)
 console.log(result);
 
 