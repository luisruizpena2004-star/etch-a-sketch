const gridSize = 100;

createGrid(gridSize);

function createGrid(gridSize) {
    const container = document.querySelector(".container");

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
