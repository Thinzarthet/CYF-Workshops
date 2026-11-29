/*
This function should return the sum of all the numbers in the array. 
Can you spot why this function is not working and resolve.
*/

function calculateSum(arr) {
    let sum = 0;
    for (let i = 0; i <= arr.length; i++) { // Stop at the last index (length - 1) to avoid an unnecessary extra round.
      sum += arr[i];
    }
    return sum;
  }
  
  let arr = [1, 2, 3, 4, 5];
  let sum = calculateSum(arr);
  console.log("The sum of " + arr + " is " + sum);

  // Round 1, i=0, sum = 0 + arr[0] = 1
  // Round 2, i=1, sum = 1 + arr[1] = 3
  // Round 3, i=2, sum = 3 + arr[2] = 6
  // Round 4, i=3, sum = 6 + arr[3] = 10
  // Round 5, i=4, sum = 10 + arr[4] = 15
  // Round 6, i=5, sum = 15 + undefined , that cuase bug

  function calculateSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) { // Stop at the last index (length - 1) to avoid an unnecessary extra round.
      sum += arr[i];
    }
    return sum;
  }
  
  let arr = [1, 2, 3, 4, 5];
  let sum = calculateSum(arr);
  console.log("The sum of " + arr + " is " + sum);