
const findSmallest = (arr) => {
  let smallest = arr[0];
  let smallestIndex = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
      smallestIndex = i;
    }
  }

  return smallestIndex;
}


// o(n^2) time complexity
const selectionSort = (arr) => {
  const newArr = [];
  const tempArr = arr.slice();

  // while (arr.length > 0) {
  //   console.log(arr);
  //   const smallestIndex = findSmallest(arr);
  //   newArr.push(arr[smallestIndex]);
  //   arr.splice(smallestIndex, 1);
  // }

  for (let i = 0; i < arr.length; i++) {
    const smallestIndex = findSmallest(tempArr);
    newArr.push(tempArr[smallestIndex]);
    tempArr.splice(smallestIndex, 1);
  }

  return newArr;
}


const result = selectionSort([5, 3, 6, 2, 10]);
console.log({ result });
