//aynch->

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
function displayData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("iam displaying the data");
    }, 2000);
  });
}
//try catch block
async function Data() {
  try {
    let fetchedData = await fetchData();
    console.log(fetchedData);
    let arrangingData = await arrangeData();
    console.log(arrangingData);
    let displayingData = await displayData();
    console.log(displayingData);
  } catch (error) {
    console.log("error", error);
  }
}
Data();
