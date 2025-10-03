
const arr = [2, 5, 100, 102, 123, 124, 132, 140, 145, 190, 191, 193, 194];

const binarySearch = (arr, item) => {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    let guess = arr[mid];
    console.log('guess', guess);

    if (guess === item) {
      return mid;
    }

    if (guess > item) {
      high = mid - 1;
    } else {
      low = mid + 1
    }
  }

  return null;
};

const index = binarySearch(arr, 191);
console.log({ index });


