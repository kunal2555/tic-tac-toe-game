const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let board = ["","","","","","","","",""];
let running = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// start game
cells.forEach((cell, index) => {
    cell.addEventListener("click" , () => cellClciked(index));
});

restartBtn.addEventListener("click", restartGame);

// function: cell clicked
function cellClciked(index){
    if(board[index] !== "" || running === false){
        return;
    }
    updateCell(index);
    checkWinner();
}

// function update cell
function updateCell(index){
    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

}
// function change player
function changePlayer() {
  currentPlayer = (currentPlayer === "X") ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer} Turn`;
}

// function check winner 
function checkWinner() {
    let winnerFound = false;

    for (let pattern of winPatterns){
        const[a, b, c] = pattern;

        if (board[a]==="" || board[b] === ""|| board[c] === "") {
            continue;
        }
        if (board[a]=== board[b]&& board[b] === board[c]){
            winnerFound = true;
            break;
        }
    }
    if (winnerFound) {
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        running = false;

    }
    else if (!board.includes("")) {
    statusText.textContent = "Game Draw 😐";
    running = false;
  }
  else {
    changePlayer();
  }
}

// function: restart game
function restartGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;

  statusText.textContent = "Player X Turn";

  cells.forEach(cell => {
    cell.textContent = "";
  });
}