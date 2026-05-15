const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("statusText");
const newGameBtn = document.getElementById("newGame");

/** @type {("X" | "O" | null)[]} */
let cells = Array(9).fill(null);
/** @type {"X" | "O"} */
let current = "X";
let gameOver = false;
/** @type {number[] | null} */
let winningLine = null;

function render() {
  boardEl.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cell";
    btn.dataset.index = String(i);
    btn.setAttribute("role", "gridcell");
    btn.setAttribute("aria-label", `Cell ${i + 1}`);

    const mark = cells[i];
    if (mark) {
      btn.textContent = mark;
      btn.classList.add(mark === "X" ? "mark-x" : "mark-o");
      btn.disabled = true;
    } else {
      btn.disabled = gameOver;
      btn.setAttribute("aria-label", `Cell ${i + 1}, empty`);
    }

    if (winningLine && winningLine.includes(i)) {
      btn.classList.add("win");
    }

    btn.addEventListener("click", () => playMove(i));
    boardEl.appendChild(btn);
  }

  if (gameOver) {
    if (winningLine) {
      const winner = cells[winningLine[0]];
      statusEl.textContent = `${winner} wins`;
    } else {
      statusEl.textContent = "Draw";
    }
  } else {
    statusEl.textContent = `${current}'s turn`;
  }
}

/**
 * @returns {number[] | null}
 */
function findWinningLine() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return line;
    }
  }
  return null;
}

function playMove(index) {
  if (gameOver || cells[index] !== null) return;

  cells[index] = current;
  const line = findWinningLine();
  if (line) {
    winningLine = line;
    gameOver = true;
  } else if (cells.every((c) => c !== null)) {
    gameOver = true;
  } else {
    current = current === "X" ? "O" : "X";
  }
  render();
}

function reset() {
  cells = Array(9).fill(null);
  current = "X";
  gameOver = false;
  winningLine = null;
  render();
}

newGameBtn.addEventListener("click", reset);

reset();
