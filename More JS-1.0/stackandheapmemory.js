// Memory => Stack Memory (Primitive) & Heap Memory (Reference)

let myname = "Rehman";

let anothername=myname;

anothername = "Abdul";
 
console.log(myname);
console.log(anothername);





let userOne = {
    name : "rehman",
    email : "rehmanbanday5@gmail.com"
}

let userTwo=userOne;

userTwo.email = "abdul5@gmail.com";

console.log(userOne.email)
console.log(userTwo.email)