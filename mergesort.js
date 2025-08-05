//1. sort the left half
//2. sort the right half
//3. merge the two halves
function mergeSort(arr) {
  let leftHalfArr = arr.slice(0, Math.round(arr.length / 2));
  let rightHalfArr = arr.slice(Math.round(arr.length / 2));
  let mergedSortArr = [];
  //base case
  if (arr.length === 1) {
    mergedSortArr = arr;
  } else if (arr.length > 1) {
    let leftHalf = mergeSort(leftHalfArr);
    let rightHalf = mergeSort(rightHalfArr);
    while (leftHalf.length !== 0 && rightHalf.length !== 0) {
      if (leftHalf[0] < rightHalf[0]) {
        mergedSortArr.push(leftHalf[0]);
        leftHalf.shift();
        if (leftHalf.length === 0) {
          mergedSortArr.push(...rightHalf);
        }
      } else {
        mergedSortArr.push(rightHalf[0]);
        rightHalf.shift();
        if (rightHalf.length === 0) {
          mergedSortArr.push(...leftHalf);
        }
      }
    }
  }
  return mergedSortArr;
}

let arr = [3, 2, 1, 13, 8, 5, 0, 1];
let arr2 = [105, 79, 100, 110];
let arr3 = [105, 79, 99, 101, 89, 100, 110];

console.log(mergeSort(arr3));
