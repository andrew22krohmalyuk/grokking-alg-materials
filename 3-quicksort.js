const array0 = [2, 4, 6];
const array1 = [2, 4, 6];
const array2 = [2, 6, 4, 11, 3, 9];
const array3 = [22, 34, 45, 55, 56, 90, 91, 92];

// Divide & Conquer approach
const sum = (arr) => {
  // BASE CASE
  if (arr.length === 1) return arr[0];

  // RECURSIVE CASE
  const item = arr.splice(0, 1);
  return item[0] + sum(arr);
}

const numberOfItems = (arr) => {
  // BASE CASE
  if (arr.length === 0) return 0;

  // RECURSIVE CASE
  arr.splice(0, 1);
  return 1 + numberOfItems(arr);
}

const findMaximum = (arr) => {
  // BASE CASE
  if (arr.length === 1) return arr[0];

  // RECURSIVE CASE
  if (arr[0] > arr[1]) {
    arr.splice(1, 1);
  } else {
    arr.splice(0, 1);
  }
  return findMaximum(arr);
}

const binarySearch = (arr, item) => {
  const mid = Math.floor(arr.length / 2);
  // console.log({ length: arr.length, mid })
  const guess = arr[mid];
  // console.log('call', { arr, item, guess });

  // BASE CASE
  if (item === guess) return guess;
  if (item < guess) arr.splice(mid);
  if (item > guess) arr.splice(0, mid + 1);

  return binarySearch(arr, item);
};

// console.log('sum =', sum(array0));
// console.log('numberOfItems =', numberOfItems(array1));
// console.log('findMaximum =', findMaximum(array2));
// console.log('binarySearch ==', binarySearch(array3, 22));

// console.log('array3', array3);
// console.log('array3', array3.splice(3));

const quickSortRawArray = [6, 2, 8, 4, 10, 3, 7, 5, 9, 1];


// o(n log n) average case time complexity
// o(n^2) worst case time complexity
const quicksort = (arr) => {
  // BASE CASE
  if (arr.length < 2) return arr;

  const pivot = arr[0];
  const less = arr.filter(i => i < pivot);
  const greater = arr.filter(i => i > pivot);

  return [...quicksort(less), pivot, ...quicksort(greater)];
}


const result = quicksort(quickSortRawArray);
console.log('quicksort', result);
