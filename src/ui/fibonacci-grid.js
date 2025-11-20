export function createFibonacciGrid(fibArray) {
    const gridContainer = document.createElement("div");

    gridContainer.classList.add("fibonacci-grid");
    fibArray.forEach(number => {
        const numberBox = document.createElement("div");
        const numberText = document.createElement("p");

        numberBox.classList.add("number-box");
        numberText.textContent = number;

        numberBox.appendChild(numberText);
        gridContainer.appendChild(numberBox);
    });

    return gridContainer;
}