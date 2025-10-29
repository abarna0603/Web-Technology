let arr=[1,1,0,1,0,0,1,0,1]
i=0
j=0
while (j<arr.length) {
    if (arr[j]!=0) 
        j++
    else{
        let t=arr[j]
        arr[j]=arr[i]
        arr[i]=t

        i++;
        j++;

    }
}
console.log(arr);

let ar=[1,1,0,1,0,0,1,0,1]
i=0
j=0
while (j<arr.length) {
    if (arr[j]=1) 
        j++
    else{
        let t=arr[i]
        arr[i]=arr[j]
        arr[j]=t

        i++;
        j++;

    }
}
console.log(ar);

