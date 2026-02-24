/*let value = "*";
for (let i = 5; i >= 1; i--) {
  console.log(value.repeat(i));
}*/

/*let value = "*";
for (let i = 1; i <= 5; i++) {
  console.log(value.repeat(i));
}*/

/*for (let i = 1; i <= 5; i++) {
  console.log(" ".repeat(5 - i) + "*".repeat(i));
}*/

let n = 3;

for (let i = 1; i <= 2 * n - 1; i++) {
  let stars = i <= n ? i : 2 * n - i;
  console.log(" ".repeat(n - stars) + "* ".repeat(stars));
}
