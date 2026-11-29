/*
This function should return the value of the largest number in the given array. 
Can you fix the bug in this function

*/

function getLargestNum(arr) {
    let largestNum = 0; // this condition is true for positve number. 
    for (let i = 0; i <= arr.length; i++) {  // first i=0 and i keep on +1 till i reach or less than the length of arr
      if (arr[i] > largestNum) { // the condition arr[i] is greater than largestNum
        largestNum = arr[i]; 
      }
    }
    return largestNum;
  }
  let arr = [1, 2, 3, 4, 5]; // [] is array, list of items

  console.log (getLargestNum(arr));

  // i will keep +1 till i reach the arr.length = 5
  // Round 1, i=0, largestNum=0, arr[0]=1 > largestNum=0, so give the largestNum=1
  // Round 2, i=1, largestNum=1, arr[1]=2 > largestNum=1, so give the largestNum=2
  // Round 3, i=2, largestNum=2, arr[2]=3 > largestNum=2, so give the largestNum=3
  // Round 4, i=3, largestNum=3, arr[3]=4 > largestNum=3, so give the largestNum=4
  // Round 5, i=4, largestNum=4, arr[4]=5 > largestNum=4, so give the largestNum=5
  // Round 6, i=5, largestNum=5, arr[5]=undefined, the condition is not true, so return = largestNum = 5

  /* Note: When I run this function in node, it gives only one answer = 5, why? */

  function getLargestNum(arr) {
  let largestNum = arr[0];

  for (let i = 0; i < arr.length; i++) { // Stop at the last index (length - 1) to avoid an unnecessary extra round.
    if (arr[i] > largestNum) {
      largestNum = arr[i];
    }
    // Prints the value during EVERY round
    console.log("Round", i + 1, "-> largestNum is:", largestNum);
  }

  return largestNum; // Still returns only the final answer (5)
}
let arr = [1, 2, 3, 4, 5]; // [] is array, list of items
console.log("Final answer:", getLargestNum(arr));
