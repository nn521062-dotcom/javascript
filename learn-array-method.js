//let arr = ["india", "srilanka"];
//console.log(arr);

//push method->adding a elememt to array
//arr.push("astralia");

//console.log(arr);

//pop->remove element from array
/*arr.pop();
console.log(arr);*/

/*arr.unshift("zimbombe"); //adding a element in beginning
console.log(arr);

arr.shift(); //remove element
console.log(arr);*/

/*let arr = ["a", "z", "e", "b", "h"];
console.log(arr);
console.log(arr.sort()); //sort->arrangin in orderwise or in alphabetic order
console.log(arr.sort().reverse()); //reverse->opposite to sort
console.log(arr.join(""));*/ //joining the element

/*let arr = [1, 2, 3, 4, 5, 6];
let final = 7;
let result = [];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] + arr[j] === 7) {
      result.push([i, j]);
    }
  }
}
console.log(result);*/

//palindrome
/*function checkPalindrome(word) {
  let original = word.trim();

  let reversedWord = word.trim().split("").reverse().join("");

  if (word == reversedWord) {
    return true; // It is a palindrome
  } else {
    return false; // It is not a palindrome
  }
}
let word = "madam";
console.log(checkPalindrome(word));

//sir notes
let str = "madam";
let op = str.split("").reverse().join("");
if (str === op) {
  console.log("its a pailndrome");
}*/

/*let arr = ["david", 23, false];
console.log(arr);*/

let arr = [1, 2, 3, 4, 5, 6];
let final = 7;
let result = [];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] + arr[j] === 7) {
      result.push([i, j]);
    }
  }
}
console.log(result);
