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


// attribute  : get the attribute vaule
let id = heading.getAttribute("id");
console.log(id);

// node.style : modify an elemnt inline css style dirctly
let div = document.querySelector(".item");
console.log(div.style); // access style of div
div.style.backgroundColor = "green";
div.style.backgroundColor = "purple";
div.style.fontSize = "26px";
div.innerText = "Hello !";



let ID = document.querySelector("#header");
console.log(ID.style);
ID.style.backgroundColor = "yellow";
ID.style.fontSize = "50px";
ID.innerText = "DOM ";

// creating an elemnt
console.log("Button only create in memory")
let btn = document.createElement("button");
btn.innerText = "Click Me !";
console.log("button insert");

// node.append(el) : add el at end of node (inside the elemnt)
div.append(btn);

// node.prepend(el) : add el at the start of node ( inside the element)
let btn1 = document.createElement("button");
btn1.innerText = "Click Me !";
console.log("button insert");
div.prepend(btn1);

// node.before(el) : adds el immediately before node (outside the element)
let btn2 = document.createElement("button");
btn2.innerText = "Click Me !";
console.log("button insert");
div.before(btn2);

// node.after(el) : add el immediately after node ( outside the element)
let btn3 = document.createElement("button");
btn3.innerText = "Click Me !";
console.log("button insert");
div.after(btn3);


// deleting element from the DOM
// node .appendchild() : adds a node to the end of the list of children of a specifiedparent node
 let Para = document.querySelector("p");
 Para.remove();  //remove abc paragraph

 