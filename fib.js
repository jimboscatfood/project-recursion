function fibs(num) {
  let fibArr = [];
  for (let i = 0; i <= num; i++) {
    if (i === 1) {
      fibArr.push(0);
    } else if (i === 2) {
      fibArr.push(1);
    } else if (i > 2) {
      fibArr.push(fibArr[i - 2] + fibArr[i - 3]);
    }
  }
  return fibArr;
}

console.log(fibs(8));

//recursion logic: use a big problem and decompose into smaller problems
//let's take fibsRec(3) for an example, the results should be [0,1,1]
//so it means fibRecs(n) = fibRecs(n-2) + fibRecs (n-1)
//but since the result need to be an array, a array should be created and returned in the process
function fibsRec(num) {
  let fibArr = [];
  //base cases
  console.log("This was printed recursively");
  if (num === 1) {
    fibArr = [0];
  } else if (num === 2) {
    fibArr = [0, 1];
  } else if (num > 2) {
    let newNum = fibsRec(num - 1).pop() + fibsRec(num - 2).pop();
    fibArr = fibsRec(num - 1);
    fibArr.push(newNum);
  }
  return fibArr;
}
