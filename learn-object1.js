/*let newObject = {
  name: "kavya",
  city: "Bangalore",
  country: "India",
};
console.log(newObject.name);

 newObject.state = "KAR";

 console.log(newObject);*/

/*let newObject = {
  name: "kavya",
  city: "Bangalore",
  country: "India",
  isEmployed: true,
  hello: function () {
    console.log("inside object function");
  },
};*/

/*let data = {
  //name:"johnson"
  age: 10,
};

console.log(Object.keys(newObject));
console.log(Object.values(newObject));

// //assign method
Object.assign(newObject, data);
console.log("updated object", newObject);*/

//nesting

/*let newnameObject = {
  name: "kavya",
  city: "Bangalore",
  country: "India",
  isEmployed: true,
  address: {
    street: "12th street",
  },
  hello: function () {
    console.log("inside object function");
  },
};

//for in loop-iterate object data
for (let key in newnameObject) {
  console.log("key", key);
  console.log("value", newnameObject[key]);
}

console.log(newnameObject.address.street);*/

//array of object

let data = [
  { name: "iphone", price: 30000 },
  { name: "iphone", price: 30000 },
  { name: "iphone", price: 30000 },
  { name: "samsung", price: 30000 },
  { name: "realme", price: 30000 },
  { name: "samsung", price: 30000 },
];
//JS program to filter and fetch me only iphone

/*let data2 = [];
for (let i = 0; i < data.length; i++) {
  if (data[i].name === "iphone") {
    data2.push(data[i]);
  }
}
console.log(data2);*/

let updatedArray = [];

function filterArray(value) {
  for (let i = 0; i < value.length; i++) {
    if (data[i].name === "iphone") {
      updatedArray.push(data[i]);
    }
  }
  return updatedArray;
}
let filtereddata = filterArray(data);
console.log("i have filtered output");
console.log(filtereddata);
