const sumArray = (numbers) => {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
};
console.log(sumArray([1, 2, 3]));

// total = 0
// Round 1, i=0, total = 0 + no[0] = 1
// Round 2, i=1, total = 1 + no[1] = 3
// Round 3, i=2, total = 3 + no[2] = 6
//  return 6
