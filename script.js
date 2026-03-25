const container = document.getElementById("container");

// Create Grid
function createGrid(size) {
    container.innerHTML = ""; // clear old grid

    let squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        let div = document.createElement("div");
        div.classList.add("square");

        div.style.width = squareSize + "px";
        div.style.height = squareSize + "px";

        // Hover effect
        div.addEventListener("mouseover", () => {
            div.style.backgroundColor = "black";
        });

        container.appendChild(div);
    }
}

// Default grid
createGrid(16);

// Change Grid Size
function changeGrid() {
    let newSize = prompt("Enter number of squares per side (max 100):");

    if (newSize > 100) {
        alert("Maximum is 100!");
        return;
    }

    createGrid(newSize);
}