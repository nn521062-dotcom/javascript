//array is non primitive data types
//array is an object which used to store the collection of data
//array is collection of data , stored in elements
/*let data = [1, 2, 3, 4, 5];
console.log(data.length);
console.log(data[4]);

for (let i = 0; i < data.length; i++) {
  console.log("i am prnting array", data[i]);
}

//push to add element
data.push(6);
console.log(data);
//pop to remove element
data.pop();
console.log(data);

//sort
console.log(data.sort());
// reverse
console.log(data.reverse());

//shift and unshift
//shift removes the first element
data.shift();
console.log(data);

// unshift add element at first
data.unshift(12);
console.log(data);

let data1 = ["orange", "black", "blue", "red", "green"];
data1.push("violet"); //adds violet at last
console.log(data1);
data1.shift(); // removes first element
console.log(data1);
data1.unshift("blue"); //adds the first element

console.log(data1);*/

//new arrays
/*let arr = ["1", "2", "3", "4"];
console.log(arr[0]);
console.log(arr.length);
for (let i = 0; i < arr.length; i++) {
  console.log("value is", arr[i]);
}*/

/*let str = "i am in Bangalore";
console.log(str.split("a"));*/

//number of accurances
/*let str = "I am in Bangalore";
let count = str.split("a").length - 1;
console.log(count);*/

//largest value
/*let text = "I am in Bangalore";
let words = text.split(" ");
let largest = "";
for (let i = 0; i < words.length; i++) {
  if (words[i].length > largest.length) {
    largest = words[i];
  }
}
console.log(largest);*/

let text = "I am in Bangalore";
let count = 0;

for (let i = 0; i < text.length; i++) {
  if (text[i] === "a") {
    count++;
  }
}

console.log("Number of a:", count);
