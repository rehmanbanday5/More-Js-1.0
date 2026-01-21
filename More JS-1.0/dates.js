let myDate = new Date();
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(typeof myDate);


let myCreatedDate = new Date(2026, 7 , 26)
console.log(myCreatedDate.toDateString());



let myOwnDate = new Date("2026-08-26");
console.log(myOwnDate.toLocaleDateString);



let myTimeStamp = Date.now();
console.log(myTimeStamp);

let NewDate = new Date();
console.log(NewDate);
console.log(NewDate.getMonth());


NewDate.toLocaleString('default',{
    weekday : "long",
})
