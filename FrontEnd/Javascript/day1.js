console.log("Hello Wrold");
console.log("Welcome");

age=20;
console.log(age);

Name="ABC";
console.log(Name);

x=null;
console.log(x);

y=undefined;
console.log(y)

bool=true;
console.log(bool);

let fullName = "XYZ";
console.log(fullName);

const PI = 3.14;
console. log(PI)

// var : re-assign variable or this is not use
// most uses let and const they are block scope

// datatype
// 1. Primitive datatype : number string boolean undefined null BigInt Symbol  
// 2. non Primitive datatype : object (array function) or object store data in key-value pair

const stud = {
    name : "XYZ" ,
    rollno : 16 ,
    age : 20,
    percentage : 80.90 ,
} ;

console.log(stud);
// get objcet value using this below to mathod
console.log(stud.name);
console.log(stud["name"]);
// change name in object
stud["name"]="A";
stud["age"]=21;
console.log(stud)