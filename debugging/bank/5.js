/*
This code contains more than one error. Can you find and fix the errors.
*/

let list1 = [1, 2, 3, 4, 5];
let list2 = [6, 7, 8, 9, 10];

function mergeLists(list1, list2) {
  let mergedList = [];
  for (let i = 0; i < list1.length; i++) {
    mergedList.push(list1[i]);
    for (let j = 0; j < list2.length; j++) { 
    // i++ inside j loop, so keep j=0 forever
    /* if change j++ inside j loop, it will not run alternately, the inner j loop push all items of list2, then go back to i loop to 
    run next index of list1 and then runs the whole j loop agian */
    // To get alternatively, i & j loop are writtern in one sentence.
      mergedList.push(list2[j]);
    }
  }
  return mergedList;
} 
//Expected output: [1,6,2,7,3,8,4,9,5,10]
console.log(mergeLists(list1, list2)); 

// Round 1, i=0, mergedlist.push(list1[0]) , [1] / j=0, mergedlist.push(list2[0]) , [6] , so [1,6]
// Round 2, i=1, mergedlist.push(list1[1]) , [2] / j=0, mergedlist.push(list2[0]) , [6] , so [1,6,2,6]
// Round 3, j=0, mergedlist.push(list2[0]) , [6] , so [1,6,2,6,6,]

let list1 = [1, 2, 3, 4, 5];
let list2 = [6, 7, 8, 9, 10];

function mergeLists(list1, list2) {
  let mergedList = [];
  for (let i = 0; i < list1.length; i++) { // in this case, lengths of list1 and list2 are same.
    mergedList.push(list1[i]);
    mergedList.push(list2[i]);
  }
  return mergedList;
}
console.log(mergeLists(list1, list2));


let listA = ["cake", "biscuit"]
let listB = ["beef", "chicken", "pork"]
function totalLists(listA, listB) {
  let newList = [];
  let maxLength = Math.max(listA.length,listB.length); // 3
  for (let i = 0; i < maxLength; i++) {
    newList.push(listA[i]);
    newList.push(listB[i]);
  }
  return newList;
}
console.log(totalLists(listA,listB)); // ["cake", "beef", "biscuit", "chicken", "undefined", "pork"]


let listA = ["cake", "biscuit"]
let listB = ["beef", "chicken", "pork"]
function totalLists(listA, listB) {
  let newList = [];
  let maxLength = Math.max(listA.length,listB.length); // 3
  for (let i = 0; i < listA.length; i++) {
    newList.push(listA[i]); }
  for (let i = 0; i < listB.length; i++) {
    newList.push(listB[i]); }
  return newList;
}
console.log(totalLists(listA,listB)); // ["cake", "biscuit", "beef", "chicken", "pork"]

let listA = ["cake", "biscuit"]
let listB = ["beef", "chicken", "pork"]

function totalLists(listA, listB) {
  let newList = [];
  let maxLength = Math.max(listA.length,listB.length); // 3

  for (let i = 0; i < maxLength; i++) {
    if (i < listA.length) {
    newList.push(listA[i]); }
    if (i < listB.length) {
    newList.push(listB[i]); } 
  }
  return newList;
 }
console.log(totalLists(listA,listB)); // ["cake", "beef", "biscuit", "chicken", "pork"]


let setA = [0, 1]
let setB = [10, 9]
function combinedSet (setA, setB){
  let totalSet = [];
  for (i=0, j=0; i<setA.length && j<setB.length; i++, j++) {
    totalSet.push(setA[i]);
    totalSet.push(setB[i]);
  }
  return totalSet;
}
console.log(combinedSet(setA,setB));