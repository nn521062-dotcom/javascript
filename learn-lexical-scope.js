//lexical scoping

//lexical varients

//global scope->available throughout the js
//local->
//nested
//block

/*let brand = "5star";//global
//brand->occurs globally
function ad() {
  console.log(`brand is:${brand}`);
}
console.log(`outside:${brand}`);
ad();*/

/*function add() {
  let name1 = "ramesh";//local scope
  console.log(`ad artist:${name1}`);
}
add();
console.log(`artsist outside:${name1}`);*/
let brand = "5star"; //global
function add() {
  let name1 = "ramesh"; //local

  function display() {
    let name2 = "suresh"; //nested scope
    console.log(`artist two:${name2}`);
    if (true) {
      let final = "ad"; //block  scope
      console.log(
        `${final} is performed by ${name1} ${name2} for ${brand} brand`,
      );
    }
  }
  display();
}
add();
//console.log(`name 2 is:${name2}`);
