//bubble sort->aorting the elemets in an array
//ascending order

/*function bubblesort(arr) {
  let interChange;
  do {
    interChange = false;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > arr[i + 1]) {
        //decending order-><
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        interChange = true;
      }
    }
  } while (interChange);
  return arr;
}
let arr = [-3, 30, 1, -2, 10];
let sortedArray = bubblesort(arr);
console.log(`sorted array is:${sortedArray}`);*/

//console.log("sorted array:", sortedArray);

//decending order
/*function bubblesort(arr) {
  let interChange;
  do {
    interChange = false;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < arr[i + 1]) {
        
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        interChange = true;
      }
    }
  } while (interChange);
  return arr;
}
let arr = [-3, 30, 1, -2, 10];
let sortedArray = bubblesort(arr);
console.log(`sorted array is:${sortedArray}`);*/

//another array example
//ascending order
/*function bubblesort(arr) {
  let interChange;
  do {
    interChange = false;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > arr[i + 1]) {
        
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        interChange = true;
      }
    }
  } while (interChange);
  return arr;
}
let arr = [-6, 20, 8, -2, 4];
let sortedArray = bubblesort(arr);
console.log(`sorted array is:${sortedArray}`);*/

//descending order
/*function bubblesort(arr) {
  let interChange;
  do {
    interChange = false;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < arr[i + 1]) {
        //decending order-><
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        interChange = true;
      }
    }
  } while (interChange);
  return arr;
}
let arr = [-6, 20, 8, -2, 4];
let sortedArray = bubblesort(arr);
console.log(`sorted array is:${sortedArray}`);*/

//clouser->it is js function that allows to retain outer variable value even after outer function is closed
//it is a js fxn that remembers outer variable even after outer fxn is closed

/*function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(`count is :${count}`);
  }
  inner();
}
outer();
outer();*/
