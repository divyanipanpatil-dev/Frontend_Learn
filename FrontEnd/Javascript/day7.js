// function : block of code that performs a specific task , can be uses whenever is requied or needed
// function definatiom
function demo() {
    console.log("Function");
}

// function call
demo();

// function with Parameter
function Demo(msg) { //Paramenter
    console.log(msg);
}
Demo("Good Moring!!"); //argument

// sum funcation 
function sum(x, y) {
    // x and y are local variable and this scope only within function 
    // this called block scope
    s = x + y;
    return s; //return value 
    console.log("This dont execute");
}
let result = sum(10, 20);
console.log(result);


// arrow function compact way of writing a function
// sum fuction using arrow function
const arrow_sum = (a, b) => {
    console.log(a + b);
}
console.log("sum fuction using arrow function");
arrow_sum(10, 20);


const arrow_demo = () => {
    console.log("Hello");
}
arrow_demo();

// practice
// in string return a vowals ( a, e, i, o, u)
function count_vowals(Str) {
    let count = 0;
    for (let v of Str) {
        if (v === "a" || v === "e" || v === "i" || v === "o" || v === "u") {
            console.log("Vowals : ", v);
            count ++;
            console.log(count);
        }
    }
}
count_vowals("Hello");



// foreach loop in array 
// array-name . foreach(callback function)
// callback function : is a function  as an argument to another function
// highter order function or method

let arr = [1, 2, 3, 4, 5];
arr.forEach(function myfunction(val, i, arr)
// val : array each element
// i : index of array element
// arr : print all array
{ //val each value at index
    console.log(val ,i, arr);
})

console.log("using arrow function")
arr.forEach((val) => {
    console.log(val);
})

// practice
let a = [2,3,4,5,88];
console.log("square root");
a.forEach(function square(A){
    console.log(A * A);
})

// method
// map : create a new array with the result of some operation the value its callback return are used to form new array
// map similar to foreach loop
console.log("using map method");
let MAP = a.map((val) => {
    // console.log(val);
    return val * 2;
})

console.log(MAP)
console.log(a);


//filter : create a new array of elements thst give true for a condition 
let A = [ 1, 2,3 ,4,5,6];
console.log("even array using filter method");
let even = A.filter((val) => {
    return val % 2 == 0;
})
console.log(even);


// reduce : 
let X = [1, 2, 3, 4, 5]
console.log("using reduce method");
let reduce_ex = X.reduce((result , current) =>
{
    return result + current;
})

console.log(reduce_ex);


// pratice
let marks = [45, 89, 99, 95 ,90, 97, 45 ,80]
let Result= marks.filter((val) =>
{
    return val >= 90;
})
console.log(Result);

// practice
let num = prompt("Enter  a number :");
let ARR = [];
for(let i = 1; i <=num ; i++){
    ARR[i-1] = i;
}
console.log(ARR);

// practice
console.log("Practice");
let Y = [1, 2, 3, 4 ,5,6];
let product = Y.reduce((result , current ) =>
{
    return result * current;
})
console.log(product);