let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#resetGame");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; // PlayesX , PlayesO;

const winPatters = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("Hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO){
            //playerO
            box.innerText = "O";
            turnO = false; 
        } else{
            // platerX
            box.innerText = "X";
            turnO = true;
        }
        box.disabled() = true;
        checkWinner();
    });
});

const disabledBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = 'Congratulations, Winner is ${winner}';
    msgContainer.classList.remove("Hide");
    disabledBoxes();
}

const checkWinner = () => {
    for( let p of winPatters){
        let pos1val = boxes[p[0]].innerText;
        let pos2val = boxes[p[1]].innerText;  
        let pos3val = boxes[p[2]].innerText; 

        if (pos1val != "" && post2val != "" && post3val  != "")
        {
            if(pos1val === pos2val && pos2val === pos3val)
            {
                showWinner(pos1val);
            }

        }
    }
};

newGameBtn = addEventListener("click", reset);
reserBtn = addEventListener("click", reset);
