//object->collectin of data which holds key value pair

/*let data = {
  name: "iphone",
  price: "15000",
};
data.color = "blue";
data.isAvailable = true;
console.log(data);
//console.log(data.name);
*/

/*let laptop = {
  name: "HP",
  model: "victus",
  generation: "I5",
  color: "blue",
  price: 6700,
};
//console.log(laptop);
console.log(laptop.name);
console.log(laptop["name"]);*/

/*let employee = {
  name: "david",
};
console.log(employee);
//add a new property
employee.programming = "js";
employee["id"] = 234;
console.log(employee);*/

/*let emp = {
  name: "david",
  id: 123,
};
console.log(Object.keys(emp));
console.log(Object.values(emp));*/

/*let person1 = {
  name: "david",
};
let person2 = {
  number: 1231234,
  name: "john",
};
let op = Object.assign(person1, person2);
console.log(op);*/

//nested object
/*let person = {
  name: "david",
  number: 1234,
  address: {
    city: "bengaluru",
    area: "rajajinagara",
  },
};
console.log(person.address.city);*/

//array of object
let response = [
  {
    brand: "iphone",
    color: "black",
  },
  {
    brand: "samsung",
    color: "blue",
  },
  {
    brand: "redmi",
    color: "grey",
  },
  {
    brand: "iphone",
    color: "red",
  },
];
let response1 = [];
for (let i = 0; i < response.length; i++) {
  if (response[i].brand === "iphone") {
    response1.push(response[i]);
  }
}
console.log(response1);
