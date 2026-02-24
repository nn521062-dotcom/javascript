//string concatination
/*let data = "hello" + "name";
console.log(data);*/

//string concat method
/*let name = "david";
let city = "bangalore";
let final = name.concat(",city");
console.log(final);*/

//template literal
/*let name2 = "david";
let final2 = "hello" + name2;
console.log(final);
let value = "hello     ${name2}";
console.log(value);*/

//type conversation
//implicit,explicit
//implicit conversation example
//console.log("5" + 2);
//this keyword
let obj = {
  name: "david",
  hello: function () {
    console.log("hello function in object ${this.name}");
  },
};
obj.hello();

//object->collectin of data which holds key value pair
