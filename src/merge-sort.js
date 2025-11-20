import { bindMergeSortForm, bindShuffleArray, displayMergeSortGrid } from "./display";

let userArray = [];

function mergeSort(arr) {
    if (arr.length === 0) {
        return [];
    }
    if (arr.length === 1) {
        return [arr[0]];
    }
    const midpoint = Math.ceil(arr.length / 2);

    const leftArr = mergeSort(arr.slice(0, midpoint));
    const rightArr = mergeSort(arr.slice(midpoint));

    let i = 0;
    let j = 0;

    const newArr = [];

    if (typeof leftArr !== "undefined" && typeof rightArr !== "undefined") {
        while (i < leftArr.length && j < rightArr.length) {
            if (leftArr[i] < rightArr[j]) {
                newArr.push(leftArr[i]);
                i++;
            } else {
                newArr.push(rightArr[j]);
                j++;
            }
        }
    }

    while (typeof leftArr !== "undefined" && i < leftArr.length) {
        newArr.push(leftArr[i]);
        i++;
    }

    while (typeof rightArr !== "undefined" && j < rightArr.length) {
        newArr.push(rightArr[j]);
        j++;
    }
    return newArr;
}

function shuffleArrayCopy(originalArr) {
    const shuffledArray = [...originalArr]; // Create a copy
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
}

function processNewNumber(number) {
    userArray.push(Number(number));
    displayMergeSortGrid(userArray, mergeSort(userArray));
}

function shuffleUserArray() {
    userArray = shuffleArrayCopy(userArray);
    displayMergeSortGrid(userArray, mergeSort(userArray));
}

bindMergeSortForm(processNewNumber);
bindShuffleArray(shuffleUserArray);
// const originalArray = [1, 2, 3, 4, 5, 6, 7];
// const shuffledArray = shuffleArrayCopy(originalArray);
// console.log("Merge Sort Case:");
// console.log(`Original Array => ${originalArray}`);
// console.log(`Shuffled Array => ${shuffledArray}`);
// console.log(`Sorted Array => ${(mergeSort(shuffledArray))}`);
// console.log("Other test examples:");
// console.log(`mergeSort([]) → [] => ${mergeSort([])}`);
// console.log(`mergeSort([73]) → [73] => ${mergeSort([73])}`);
// console.log(`mergeSort([1, 2, 3, 4, 5]) → [1, 2, 3, 4, 5] => ${mergeSort([1, 2, 3, 4, 5])}`);
// console.log(`mergeSort([3, 2, 1, 13, 8, 5, 0, 1]) → [0, 1, 1, 2, 3, 5, 8, 13] => ${mergeSort([3, 2, 1, 13, 8, 5, 0, 1])}`);
// console.log(`mergeSort([105, 79, 100, 110]) → [79, 100, 105, 110] => ${mergeSort([105, 79, 100, 110])}`);
