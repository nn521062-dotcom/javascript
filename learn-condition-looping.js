//if condition example
/*let isPremium = true;
if (isPremium) {
  console.log("nandini try to watch");
}*/

//else condition example
/*let isPremium = false;
if (isPremium) {
  console.log("nandini try to watch");
} else {
  console.log("nandini dont watch ");
}*/

//else if condition example
/*let package = 5;
if (package < 5) {
  console.log("no tax");
} else if (package > 5) {
  console.log("pay tax");
} else {
  console.log("only tax");
}*/

//switch statements
/*let color = "yellow";
switch (color) {
  case "green":
    console.log("green color");
    break;
  case "blue":
    console.log("blue color");
    break;
  case "pink":
    console.log("pink color");
    break;
  default:
    console.log("no color");
}*/

//looping
//while loop example

//do while loop
/*let i = 1;
do {
  console.log("*");
  i++;
} while (i < 5);*/

/*let value = "*";
for (let i = 5; i >= 1; i--) {
  console.log(value.repeat(i));
}*/

/*let value = "*";
for (let i = 1; i <= 5; i++) {
  console.log(value.repeat(i));
}*/

let value = 5;
for (let i = 1; i <= 5; i++) {
  console.log(" ".repeat(5 - i) + "*".repeat(i));
}
