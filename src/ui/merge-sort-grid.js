export function createMergeSortGrid(originalArray, sortedArray) {
    const mainContainer = document.createElement("div");
    const originalArrContainer = document.createElement("div");
    const sortedArrContainer = document.createElement("div");
    const shuffleArrayButton = document.createElement("button");

    mainContainer.classList.add("ms-grid-bundle");
    originalArrContainer.classList.add("ms-unsorted-grid");
    sortedArrContainer.classList.add("ms-sorted-grid");
    originalArray.forEach(number => {
        const numberBox = document.createElement("div");
        const numberText = document.createElement("p");

        numberBox.classList.add("number-box");
        numberText.textContent = number;

        numberBox.appendChild(numberText);
        originalArrContainer.appendChild(numberBox);
    });
    sortedArray.forEach(number => {
        const numberBox = document.createElement("div");
        const numberText = document.createElement("p");

        numberBox.classList.add("number-box");
        numberText.textContent = number;

        numberBox.appendChild(numberText);
        sortedArrContainer.appendChild(numberBox);
    });
    shuffleArrayButton.classList.add("shuffle-button");
    shuffleArrayButton.textContent = "Reorder original list";

    mainContainer.appendChild(shuffleArrayButton);
    mainContainer.appendChild(originalArrContainer);
    mainContainer.appendChild(sortedArrContainer);

    return mainContainer;
}