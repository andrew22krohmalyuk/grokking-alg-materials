
const countDown = (num) => {
  console.log('num', num);
  if (num <= 0) {
    console.log('DONE!');
    return;
  }
  countDown(num -1);
}


// countDown(5);

const factorial = (num) => {
  if (num === 1) return 1;
  return num * factorial(num - 1);
}

console.log(factorial(3));
