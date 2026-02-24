//clouser->it is js function that allows to retain outer variable value even after outer function is closed
//it is a js fxn that remembers outer variable even after outer fxn is closed

/*function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(`count is :${count}`);
  }
  inner();
}
outer();
outer();*/

/*function outer() {
  let count = 0;//outer value
  function inner() {
    //clouser->data needs to be protected
    count++;
    console.log(`count is ${count}`);
  }
  return inner;
}
let clouser = outer();
clouser();
clouser();*/

function banking() {
  let balance = 10000; //outer value
  function addMoney(value) {
    //addmoney,withdrawmoney->clousers
    balance = balance + value;
    return balance;
  }
  function withdrawMoney(value) {
    balance = balance - value;
    return balance;
  }
  return { addMoney, withdrawMoney };
}

let balanceData = banking();
console.log("i have balance", balanceData.addMoney(10000));
console.log("i have balance", balanceData.withdrawMoney(5000));
