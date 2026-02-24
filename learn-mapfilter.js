//map method
// //filter method->filtering the existing method
let obj = [
  {
    name: "iphone",
    price: 100000,
  },
  {
    name: "iphone",
    price: 100000,
  },
  {
    name: "iphone",
    price: 100000,
  },
  {
    name: "samsung",
    price: 40000,
  },
];
let filteredData = obj.filter((value) => value.name === "iphone");
console.log(filteredData);
let mapData = obj.map((value) => {
  console.log(value);
});
