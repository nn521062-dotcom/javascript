/*let isPremium = false;
let value = isPremium ? "PremiumUser" : "normaluser";
console.log(value);*/

//arrow function->fat arrow function
//const abc=()=>{}->syntax for arrow function
//reduced the no lines of code and helps to manage single line logic in single line statement instaed of reg block
//internally handle this keyword

/*const sum = (a, b) => {
  return a + b;
};
let value = sum(5, 10);
console.log("i have output", value);*/

/*const sum = (a, b) => a + b;

let value = sum(5, 10);
console.log("i have output", value);*/

function bubblesort(arr1) {
  let interChange;
  do {
    interChange = false;
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] > arr1[i + 1]) {
        //decending order-><
        let temp = arr1[i];
        arr1[i] = arr1[i + 1];
        arr1[i + 1] = temp;
        interChange = true;
      }
    }
  } while (interChange);
  return arr1;

  let arr1 = [-3, 30, 1, -2, 10];

  let sortedArray = bubblesort(arr1);
  //console.log(`sorted array is:${sortedArray}`);
  console.log("sorted array:", sortedArray);
}
