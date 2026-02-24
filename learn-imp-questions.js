//pattern problems

/*let str = "*";
for (let i = 1; i <= 5; i++) {
  console.log(str.repeat(i));
}*/
/*let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "";
  str += " ".repeat(n - i);
  str += "*".repeat(i);
  console.log(str);
}*/

/*let nam = "*";
for (let i = 5; i >= 1; i--) {
  console.log(nam.repeat(i));
}*/

/*for (let i = 1; i <= 5; i++) {
  console.log(" ".repeat(5 - i) + "*".repeat(i));
}*/
/*let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "";
  str += " ".repeat((n - i) * 2);
  str += "*".repeat(i);
  console.log(str);
}*/

/*let n = 5;
//upper part
for (let i = 1; i <= n; i++) {
  let row = "";
  row += " ".repeat(n - i);
  row += "*".repeat(2 * i - 1);
  console.log(row);
}
//lower part
for (let i = 5; i >= 1; i--) {
  let row = "";
  row += " ".repeat(n - i);
  row += "*".repeat(2 * i - 1);
  console.log(row);
}*/

let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "";
  str += " ".repeat(n - i);
  str += "*".repeat(i);
  console.log(str);
}
for (let i = 4; i >= 1; i--) {
  let str = "";
  str += " ".repeat(n - i);
  str += "*".repeat(i);
  console.log(str);
}
