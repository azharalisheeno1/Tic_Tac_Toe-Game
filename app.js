const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");

let newGameBTn = document.querySelector("#new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; //playerX, PlayerO

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetGame = () => {
  turn0 = true;
  enbleBoxes();
  msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
        box.style.color="blue"
      box.innerText = "O";
      turn0 = false;
      
    } else {
         box.style.color="red"
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;

    CheckWinner();
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enbleBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;

    box.innerText = "";
  }
};

const ShowWinner = (winner) => {
  msg.innerText = `Congratulations winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};

const CheckWinner = () => {
  for (var pattren of winPatterns) {
    const pos1value = boxes[pattren[0]].innerText;
    const pos2value = boxes[pattren[1]].innerText;
    const pos3value = boxes[pattren[2]].innerText;

    if (pos1value != "" || pos2value != "" || pos3value != "") {
      if (pos1value === pos2value && pos2value === pos3value) {
        ShowWinner(pos1value);
      }
    }
  }
};

newGameBTn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
