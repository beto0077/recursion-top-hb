import { createFibonacciGrid } from "./ui/fibonacci-grid";
import { createMergeSortGrid } from "./ui/merge-sort-grid";

const fibonacciForm = document.querySelector(".fibonacci-form");
const fibonacciContent = document.querySelector(".fibonacci-content");
const mergeSortForm = document.querySelector(".merge-sort-form");
const mergeSortContent = document.querySelector(".merge-sort-content");

let onFibonacciForm = null;
let onMergeSortForm = null;
let onShuffleArray = null;

function clearContainer(container) {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

function handleFibonacciForm(event) {
    event.preventDefault();
    clearContainer(fibonacciContent);
    const number = event.target[0].value;
    console.log(number);
    event.target.reset();
    if(onFibonacciForm) onFibonacciForm(number);
}

function handleMergeSortForm(event) {
    event.preventDefault();
    const number = event.target[0].value;
    console.log(number);
    event.target.reset();
    if(onMergeSortForm) onMergeSortForm(number);
}

export function bindFibonacciForm(callback) {
    onFibonacciForm = callback;
}

export function bindMergeSortForm(callback) {
    onMergeSortForm = callback;
}

export function bindShuffleArray(callback) {
    onShuffleArray = callback;
}

export function displayFibonacciGrid(fibArray) {
    console.log(fibArray);
    const fibonacciGrid = createFibonacciGrid(fibArray);
    fibonacciContent.appendChild(fibonacciGrid);
}

export function displayMergeSortGrid(originalArray, sortedArray) {
    console.log(originalArray);
    console.log(sortedArray);
    clearContainer(mergeSortContent);
    const mergeSortGrids = createMergeSortGrid(originalArray, sortedArray);
    const shuffleButton = mergeSortGrids.querySelector(".shuffle-button");
    shuffleButton.addEventListener("click", onShuffleArray);
    mergeSortContent.appendChild(mergeSortGrids);
}

fibonacciForm.addEventListener("submit", handleFibonacciForm);
mergeSortForm.addEventListener("submit", handleMergeSortForm);