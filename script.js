// ---------- 1. Variables ----------

// The board is an array of 9 items (index 0 to 8). "" means the cell is empty.
// Index layout:   0 | 1 | 2
//                 3 | 4 | 5
//                 6 | 7 | 8
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";  // X always starts
let gameActive = true;    // becomes false when someone wins or it's a draw

// All 8 ways to win: 3 rows, 3 columns, 2 diagonals
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
  [0, 4, 8], [2, 4, 6]               // diagonals
];

// ---------- 2. Get HTML elements ----------
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// ---------- 3. Functions ----------

// Runs when a cell is clicked
function handleMove(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index); // read data-index from the HTML

  // Ignore the click if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move in the array AND show it on the screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("taken", currentPlayer.toLowerCase()); // "x" or "o" for colors

  // Check the result of this move
  const winningCombo = checkWinner();

  if (winningCombo) {
    // Highlight the three winning cells
    for (let i = 0; i < winningCombo.length; i++) {
      cells[winningCombo[i]].classList.add("win");
    }
    statusText.textContent = "🎉 Player " + currentPlayer + " wins!";
    gameActive = false;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw! 🤝";
    gameActive = false;
  } else {
    switchPlayer();
  }
}

// Looks for a winning combination. Returns the combo if found, otherwise null.
function checkWinner() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    // All three cells must be filled AND contain the same symbol
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

// A draw means no empty cells are left (we only call this after checking for a winner)
function checkDraw() {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false; // found an empty cell, so the game continues
    }
  }
  return true;
}

// Change from X to O or from O to X
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// Reset everything to the starting state
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].className = "cell"; // removes taken, x, o and win classes
  }
}

// ---------- 4. Event listeners ----------
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}
restartButton.addEventListener("click", restartGame);
