// alert("Hello");
console.log(window);
window.console.log("hello");
 console.log(document); //print object as element
console.dir(document); // document object properties and menthod display
console.log(window.document); //display html code inside  javascript
console.log(window.document.head); //display a specific element head ,body ,tilte ect

// id 
let heading = document.getElementById("header");
console.log(heading);

// class
let x = document.getElementsByClassName("item");
console.log(x);

// specific element
let element = document.getElementsByTagName("p");
console.log(element);

// query selector
let query = document.querySelector("p");
console.log(query);

let querys = document.querySelectorAll("p");
console.log(querys);

// DOM Manipulation properties
// tagName : return tag for elemnt nodes
console.log("DOM Manipulation properties");
console.log(query.tagName);
// innerText : return the text content of the elemnt and all its children or change a context
console.log(query.innerText = "abc");
// innerHTML : return the plain text or html content is the elemnt
console.log(query.innerHTML);
// textContext : return textual content even for hidden elements
console.log(heading.textcontext);


// attribute  : het the attribute vaule
console.log(
heading.getAttribute(Attr));

