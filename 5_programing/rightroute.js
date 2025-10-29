 let arr=[10,20,30,40,50,60]
let n=arr.length
let copy=arr[n-1]
for (let i = n-2; i >=0; i--) {
    arr[i+1]=arr[i]
}
arr[0]=copy
console.log(arr);
