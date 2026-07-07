import { roundToOneDecimal, getRandomRgbValue } from "./modules/utils.js";

const btnGroup = document.querySelector("#btnGroup");
const container = document.querySelector(".container");

let gridSize = 16;
let useBlack = false;
createGrid(gridSize);

btnGroup.addEventListener("click", (e) => {
    let target = e.target;
    switch (target.id) {
        case "gridSizeBtn":
            changeGridSize();
            break;
        case "gridClearBtn":
            createGrid(gridSize);
            break;
        case "gridColorBtn":
            useBlack = !useBlack;
            useBlack
                ? (target.textContent = "Use rainbow colors")
                : (target.textContent = "Use only black");
            break;
    }
});
container.addEventListener("mouseenter", changeCellColor, true);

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
    gridSize = newGridSize;
    createGrid(newGridSize);
}

function changeCellColor(e) {
    let target = e.target;
    if (target.className !== "col") return;

    let opacity = 0.1;
    if (target.style.backgroundColor) {
        opacity = target.style.backgroundColor.slice(-4, -1);
        opacity = Number(opacity);
        if (Number.isNaN(opacity)) return;
        if (opacity < 1) opacity = roundToOneDecimal(opacity + 0.1);
        target.style.backgroundColor =
            target.style.backgroundColor.slice(0, -4) + opacity + ")";
    } else {
        useBlack
            ? (target.style.backgroundColor = `rgba(0,0,0,${opacity})`)
            : (target.style.backgroundColor = `rgba(${getRandomRgbValue()},${getRandomRgbValue()},${getRandomRgbValue()},${opacity})`);
    }
}
