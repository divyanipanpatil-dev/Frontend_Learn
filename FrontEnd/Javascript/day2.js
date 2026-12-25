
console.log("hello");
// this code print hello

/* multiline 
comment */

// arithmatic operator
let a = 10;
let b = 20;
console.log("a =",a);
console.log("b =",b);
console.log("a + b =",a + b);
console.log("a - b =",a - b);
console.log("a * b =",a * b);
console.log("a / b =",a / b);
console.log("a % b =",a % b);

// unary operator
// post increment or decrement
let A = 5;
let B = 7;
console.log("A =",A);
console.log("B =",B);
A++
console.log("A++ = ", A);
B--
console.log("B-- = ", B);
// pre increment or decrement
++A
console.log("++A = ",A);
--B
console.log("--B =",B);

// Assignment operator
let Num = 10;
console.log("Num = ",Num);
console.log("Num += 1",Num += 1);
console.log("Num -= 1",Num -= 1);
console.log("Num *= 2",Num *= 2);
console.log("Num /= 2",Num /= 2);
console.log("Num %= 2",Num %= 2);

// Comparision operators
let num1 = 10;
let num2 = 20;
let num3 = "10";
// javascript convert string into number
console.log("num1 =", num1);
console.log("num2 =",num2);
console.log("num1 == num2 ",num1 == num2);
console.log("num1 != num2", num1 != num2);
console.log("num1 == num3",num1 == num3);
console.log("num1 === num3",num1 === num3);
// this === operator check value , datatype 
console.log("num1 > num2",num1 > num2);
console.log("num1 < num2",num1 < num2);
console.log("num1 >= num2",num1 >= num2);
console.log("num1 <= num2",num1 <= num2);

// logical opreators
let x = 6;
let y = 5;
let cond1 = x >= y;
let cond2 = x === y;
console.log("cond1 && cond2",cond1 && cond2);
console.log("cond1 || cond2 ", cond1 || cond2);
console.log(" ! cond1", ! cond1);
console.log("! cond2 ", ! cond2);

// conditional statements
// if statement
let age = 21; //adult
// let age = 15; // not adult
if(age > 18){
    console.log("Adult");
}
// if else statement
else{
    console.log("Not Adult")
}

// else- if statement
// let N = 23;
// let N = 0;
let N = 6;
if(N == 0){
    console.log("Zero ");
}
else if(N % 2 == 0){
    console.log("Even number");
}
else{
    console.log("Odd number");
}

// ternary operators
// condtion ? true output : false output

// let result = a = 25 ? "adult" : "not Adult";
// console.log(result);
let AGE = 16;
AGE >= 18 ? console.log("Adult") : console.log("not adult");

// switch statement
let day = 2;
switch (day) {
    case 1:
        console.log("sunday");
        break;
    
    case 2:
        console.log("Monday");
        break;

    default:
        console.log("other day");
        break;
}