//callback->passing fun as a argument to another function to handle asynchronous operatations
//fetch the data
//arrange the data
//i will diplay the data

/*function fetchData(callback) {
  setTimeout(() => {
    console.log("iam fetching the data");
    callback();
  }, 4000);
}
function arrangeData(callback) {
  setTimeout(() => {
    console.log("iam arranging the data");
    callback();
  }, 3000);
}
function diplayData() {
  setTimeout(() => {
    console.log("iam displaying the data");
  }, 2000);
}
fetchData(() => {
  arrangeData(() => {
    diplayData();
  });
});*/

//callback hell->to avoid callback hell(promise)
//promise->js fun that will either resolved or reject the operation
//syntax:new promise ((resole,reject))

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let isResponse = true;
      if (isResponse) {
        resolve("iam fetching the data");
      } else {
        reject("fetching the data failed");
      }
    }, 4000);
  });
}
function arrangeData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("iam arranging the data");
    }, 3000);
  });
}
function diplayData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("iam displaying the data");
    }, 2000);
  });
}
fetchData()
  .then((message) => {
    console.log(message);
    return arrangeData();
  })
  .then((message) => {
    console.log(message);
    return diplayData();
  })
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
