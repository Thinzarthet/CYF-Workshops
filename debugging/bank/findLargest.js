const findLargest = (numbers) => { // => `arrow function`, function name = findLargest, parameter = numbers
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) { // i doesn't start 0 because at first, largest = number[0]
    // if i = 0, just only change condition, if (numbers[i] >= largest)
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
};
console.log(findLargest([3, 7, 2, 5, 6]));

// largest = no[0]=3
// Round 1, i=1, no[1]=7 > 3, largest = no[1]=7
// Round 2, i=2, no[2]=2 > 7, false, largest = 7
// Round 3, i=3, no[3]=5 > 7, false, largest = 7
// Round 4, i=4, no[4]=6 > 7, false, largest = 7
// retun largest = 7

// So this function is correct.