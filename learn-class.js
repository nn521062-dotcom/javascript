// class is blueprint of an object
// constructor  are used to initialize the data
//this-refers to obj context
/*class Mobiles {
  constructor(brand, color) {
    this.brand = brand;
    this.color = color;
  }
}
// instance of a class is created using new keyword
let data = new Mobiles("redmi", "black");
let data2 = new Mobiles("samsung", "blue");
console.log(data);
console.log(data2);*/

//inheritance
class Mobiles {
  constructor(brand, color) {
    this.brand = brand;
    this.color = color;
  }
  showMobiles() {
    console.log(`i have ${this.brand} mobile of color ${this.color}`);
  }
  hello() {
    console.log(" say Hello");
  }
}

class Redmi extends Mobiles {
  constructor(brand, color) {
    super(); // refers parent element property
  }
  //overiding-modify the same method
  hello() {
    console.log("children class");
  }
}

//how to inherit class methods or variables ans - using extends keyword

//instance of class Mobiles
/*let data = new Mobiles("redmi", "black");
console.log(data.brand);
data.showMobiles();*/

// instance of class redmi
/*let value = new Redmi("Samsung", "blue");
value.hello();
value.showMobiles();
value.hello();*/
