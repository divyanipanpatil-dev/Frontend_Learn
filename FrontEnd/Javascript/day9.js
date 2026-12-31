// event : to perform a specific action
// 1. mouse event : click , double click 
// 2. keyboard event : keypress , keyup , keydown
// 3. from event : submit 
// 4. print event and ect.

let btn = document.querySelector("#btn1");
btn.onclick = () => {
    console.log("Button Clicked ");
} ;

let div = document.querySelector("div");
div.onmouseover = () => {
    console.log("You over a div");
};

let BTN = document.querySelector("#Btn");
BTN.onclick = (evt) => {
    console.log(evt);
    console.log("Type of event",evt.type);
    console.log("Target of event", evt.target);
    console.log("ClientX of event",evt.clientX);
    console.log("ClientY of event",evt.clientY);
};

// Adding Event listeners
let B = document.querySelector("#b");
B.addEventListener("Click", (evt) => {
    console.log("BUTTON CLICK event handler");
    console.log("Type of event",evt.type);
    console.log("Target of event", evt.target);
} );

const handler =  () => {
    console.log("Button was clicked");
    B.addEventListener("click", handler);
    B.removeEventListener("click", handler);
}

let modebtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currnt = "light";
modebtn.addEventListener("click", () => {
    if (currnt === "light"){
        currnt = "dark";
        body.classlist.add("dark");
        body.classList.remove("light");
    }
    else{
        currnt = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currnt);
});