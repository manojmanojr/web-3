const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X"; 
let aiPlayer = "O";      
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== "" || !gameActive || currentPlayer !== "X") return;

  makeMove(index, currentPlayer);
  if (gameActive) {
    setTimeout(aiMove, 500); 
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add("taken");

  if (checkWin(player)) {
    statusText.textContent = `Player ${player} Wins!`;
    gameActive = false;
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
  } else {
    currentPlayer = player === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin(player) {
  return winConditions.some(condition => {
    return condition.every(index => board[index] === player);
  });
}

function aiMove() {
  if (!gameActive) return;

  let move = findBestMove();
  makeMove(move, aiPlayer);
}

function findBestMove() {
 
  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = aiPlayer;
      if (checkWin(aiPlayer)) {
        board[i] = "";
        return i;
      }
      board[i] = "";
    }
  }

  
  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "X";
      if (checkWin("X")) {
        board[i] = "";
        return i;
      }
      board[i] = "";
    }
  }

  
  let emptyCells = board.map((val, i) => val === "" ? i : null).filter(v => v !== null);
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function restartGame() {
  board.fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);
