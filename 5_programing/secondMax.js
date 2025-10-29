let arr=[10,4,1,7,8,5]
let firstMax=-Infinity
let secondMax=-Infinity
for (let i = 0; i<arr.length; i++){
  if(arr[i]>firstMax) 
  {
    firstMax=arr[i]
    secondMax=firstMax
  }
  if(arr[i]>firstMax && arr[i]!=firstMax)
  {
    secondMax=arr[i]
  }
}
console.log(secondMax);
