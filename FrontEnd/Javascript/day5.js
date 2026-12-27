let str = "Javascript";
console.log(str);

//string property
// 1. length of string
console.log(str.length);

// 2. access specifc character from a srting
console.log(str[0]);
console.log(str[1]);
console.log(str[2]);
console.log(str[3]);

// template literals : a way to have embedded experssion in string
let special_str = `this is template literals `;
console.log(special_str);
console.log(typeof(special_str));

let obj = {
    item : "pen",
    price : 10
}
console.log("the cost of ", obj.item," is", obj.price );

// string interpertation : to create string by doing experssion of placeholder
// ` string text ${experssion} string text`

let output = `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);

// escape charecater
console.log("Hello \n World");
console.log("hello\tworld");


// string method
console.log(str.toUpperCase()); //dont change in origin string because in js string are immutable
console.log(str.toLowerCase());
let STR = "              hello";
console.log(STR.trim());
console.log("Slice a string:",str.slice(0,4));
let S = " Programmimg";
console.log(str.concat(S)); // + using concat two string
console.log("replace: ",str.replace("Javascript" , "python"));
console.log(str.charAt(0)); //J
console.log(str.charAt(5)); //c


// practice
// generate a username using based on the user input start with @, name, and length of name 
let user_name = prompt("Enter your name");
console.log(user_name)
let l = user_name.length;
console.log("@" + user_name + l);
