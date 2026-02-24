function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("iam fetching the data");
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
