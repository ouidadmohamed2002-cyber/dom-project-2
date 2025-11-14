// 1. Select elements
const colorBox = document.getElementById("color-box");
const changeBtn = document.getElementById("change-color-btn");

// 2. Function to generate a random color
function getRandomColor() {
    // Random color in HEX format
    const hex = Math.floor(Math.random() * 16777215).toString(16);
    return "#" + hex;
}

// 3. Event listener to change box color on button click
changeBtn.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
});