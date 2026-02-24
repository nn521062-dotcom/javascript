//program to find occurence of "a" in word"Bangalore"
/*function countA(value) {
  let count = 0;
  let characters = value.split("");
for (let i = 0; i < characters.length; i++) {
    if (characters[i] === "a") {
      count++;
    }
  }
return count;
}
let result = countA("Bangalore");
console.log(result);*/

// pgm to find whether a word is palindrome or not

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
console.log(checkPalindrome(word));*/

//largest ->large.length(for finding )
/*function largestword(value) {
  let data = value.split(" ");
  let large = "";
  for (let i = 0; i < data.length; i++) {
    if (data[i].length > large.length) {
      large = data[i];
    }
  }
  return large;
}
let input = "hello i am attending interviews in besant";
let final = largestword(input);
console.log("largest word is ", final);*/
