// loops : loops are used to execute a block of code again and again

// for loop
for ( let i = 0 ; i < 5 ; i++ ){
    console.log("For Execute...");
}
console.log("loop end");

// calculate number 1 to n
let sum = 0;
for(let i = 1 ; i <= 5 ; i++){
    sum = sum + i;
}
console.log("Sum = ",sum);
console.log("loop end");

// // while loop
let a = 1;
while(a <= 5){
    console.log("while loop execute...");
    a++;
}

// do while loop
let A = 6;
do{
    console.log("Do while loop execute...");
    A++;
}while(A <= 5);

// for of loop : used in string array 
let str = "Hello";
for(let v of str){
    console.log("V ",v);
}



// for in loop : used in object
let stud = {
    name : "XYZ",
    rollno : 16,
    course : "BCA",
    age : 21,
    percentage : 89.80
}

for(let i in stud){
    console.log("key: ", i ,"  value: ",stud[i]);
}


// practice 
// print all even number between 1 to 100
let size = 0;
for(let i = 1; i <= 100; i++){
    if(i % 2 == 0){
        console.log("Even No", i);
    }
}

// create a game where you start with any randowm game number. ask the user to keep 
// guessing the game number until the user enters correct value.

let game_no = "77";
let user = prompt("Guess the game number: ");
while(user != game_no){
    user = prompt("enter a wrong number ! again Guess the game number: ");
}
console.log("good");