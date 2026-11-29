/*
There is a bug in this code which may not be immediately obvious. 
Hint: Try different test cases to uncover the bug. Then update the code  to 
resolve the bug. 
*/

function calculateAverage(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) { // first i=0 and i keep on +1 till i reach less than the length of arr
      sum += arr[i]; // sum = sum + arr[i]
    }
    return sum / arr.length;
  }
  
  let arr = [1, 2, 3, 4, 5]; // length = 5
  console.log(calculateAverage(arr));


  // Round 1, i=0, sum = 0 + arr[0] = 1
  // Round 2, i=1, sum = 1 + arr[1] = 3
  // Round 3, i=2, sum = 3 + arr[2] = 6
  // Round 4, i=3, sum = 6 + arr[3] = 10
  // Round 5, i=4, sum = 10 + arr[4] = 15

  // final answer = 15/5 = 3

  