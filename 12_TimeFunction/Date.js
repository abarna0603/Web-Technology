let now=new Date()
console.log(now);

console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());

console.log(now.getDate());
console.log(now.getFullYear());
console.log(now.getDay());

let dayIndex=now.getDay()
let days=['sunday','monday','tuesday','wednesday','thursday','friday','saturday']
console.log(days[dayIndex]);

console.log(now.getMonth());


let months=['January','February','March','Apiral','May','June','July','August','September','october','November','December']


console.log(months[now.getMonth()]);

console.log(now.toDateString());

console.log(now.toLocaleTimeString());

console.log(now.toLocaleDateString());










