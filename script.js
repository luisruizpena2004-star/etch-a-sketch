const gridSizeBtn = document.querySelector("button");
const container = document.querySelector(".container");
let gridSize = 16;

createGrid(gridSize);

gridSizeBtn.addEventListener("click", changeGridSize);

function createGrid(gridSize) {
    if (container.childNodes.length > 0) container.replaceChildren();

    const row = document.createElement("div");
    row.classList.add("row");

    const col = document.createElement("div");
    col.classList.add("col");

    for (let i = 0; i < gridSize; i++) {
        row.appendChild(col.cloneNode());
    }

    for (let i = 0; i < gridSize; i++) {
        container.appendChild(row.cloneNode(true));
    }
}

function changeGridSize() {
    let newGridSize;
    do {
        newGridSize = prompt("Enter the new grid size: ", 0);
        if (newGridSize === null) return;
    } while (newGridSize < 1);
    createGrid(newGridSize);
}
