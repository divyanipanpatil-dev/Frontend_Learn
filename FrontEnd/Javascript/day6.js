// array : collection of iteams
// array is a special object
// array is a mutable
let Marks = [97, 88, 77, 54, 69];
console.log(Marks);
console.log(Marks.length);
console.log(typeof(Marks));

// access array element using index
console.log(Marks[0]); //97
console.log(Marks[4]); //69

// upadte array element using index
Marks[4] = 100;
console.log(Marks);
console.log(Marks[4]);

// looping over a array
// for loop
let stud = ["X","Y","Z","A"];
console.log("Array Element");
for(let i = 0; i < stud.length; i++)
{
    console.log(stud[i]);
}


// for - of loop
console.log("Print Array using for - of loop")
for(let s of stud){
    console.log(s.toLowerCase());
}

// practice
let M = [88, 43, 78, 98, 85];
let sum = 0;
for(let m of M){
    console.log(m);
    sum = sum + m;
}
let avg = sum / M.length;
console.log("Avgreage",avg);

let item = [250, 645, 300, 900, 50];
for(let i = 0; i< item.length; i++){
    console.log(`${item[i]} at index ${i}`);
    let offter = item[i] / 10;
    item[i] -= offter
    
}
console.log("offer to items at 10%");
console.log(item);

// array method
let a = [10];
console.log(a);
console.log("Add element in array : ");
// push method used to add element in array
a.push(20, 300, 40, 999);
console.log(a)
// pop method delete element from end and return
console.log("delete element in array : ");
console.log("Deleted element: ",a.pop(999));
console.log(a)
//tostring method is convert array into string
 let str = a.toString();
 console.log("Array convert into string ", str); 
// concat two array
let X = ["Z","Y","X"];
let combin = a.concat(X);
console.log("Concat two array",combin);
// unshift method add element in a being or starting
a.unshift("XYZ","ABC");
console.log("shift or add element at start ", a);
// shift method is delete start element 
a.shift();
console.log("Delete element from start using shift method ", a);
// slice method uses to slice a array 
console.log("Slice a array using a slice method ",a.slice(0,3));

// splice method change original array (add , remove, replace)
// splice( start index, delete element count, new element add );
 a.splice(2, 0, 101,102);
 console.log("Splice array ",a);


// practices
let company = ["Bloomberg", "Microsoft" , "Uber" , "google" , "IBM" ,"Netfix"];
console.log("Remove first company", company.shift());
company.splice(1,1,"Ola");
console.log("Remove uber and add ola in its place ",company);
company.push("Amazon");
console.log("Add Amazon at end",company);