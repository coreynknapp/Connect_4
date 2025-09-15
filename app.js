const verbs = ["trabajar", "necesitar", "escuchar", "escribir", "hablar", "aprender", "estudiar"];
const yoForms = {
  trabajar: "trabajo", necesitar: "necesito", escuchar: "escucho",
  escribir: "escribo", hablar: "hablo", aprender: "aprendo", estudiar: "estudio"
};

const board = document.getElementById("board");
let currentPlayer = "red";
let lastMove = null;

// Create board
for (let col = 0; col < 7; col++) {
  const column = document.createElement("div");
  column.className = "column";
  column.dataset.index = col;
  for (let row = 0; row < 6; row++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    column.appendChild(cell);
  }
  column.onclick = () => handleColumnClick(col);
  board.appendChild(column);
}

function handleColumnClick(colIndex) {
  const verb = verbs[colIndex];
  const answer = prompt(`Conjugate "${verb}" in the yo form:`);

  if (answer && answer.toLowerCase() === yoForms[verb]) {
    const column = board.children[colIndex];
    const emptyCell = [...column.children].find(cell => !cell.classList.contains("red") && !cell.classList.contains("yellow"));
    if (emptyCell) {
      emptyCell.classList.add(currentPlayer);
      lastMove = { cell: emptyCell, player: currentPlayer };
      currentPlayer = currentPlayer === "red" ? "yellow" : "red";
    }
  } else {
    alert("Incorrect. Try again.");
  }
}

function undoMove() {
  if (lastMove) {
    lastMove.cell.classList.remove("red", "yellow");
    currentPlayer = lastMove.player;
    lastMove = null;
  }
}
