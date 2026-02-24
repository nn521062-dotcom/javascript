/*class Animal {
  speak() {
    console.log("animal");
  }
}
class Cat extends Animal {
  speak() {
    console.log("meow meow");
  }
}
class Dog extends Animal {
  speak() {
    console.log("bow bow");
  }
}
let cat = new Cat();//instance of a cat
console.log(cat.speak());
let dog = new Dog();
console.log(dog.speak());*/

//destructuring
/*let obj = {
  name: "nandu",
  city: "mysuru",
};
const { name, city } = obj;
console.log(name);
console.log(obj.name);*/

//arrow function->no return statement required for single line and handles internally this keyword
/*const add = (a, b) => {
  return a + b;
};
let value = add(5, 2);
console.log(value);*/
const add = (a, b) => a + b;

let value = add(5, 2);
console.log(value);
