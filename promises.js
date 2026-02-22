const promiseOne = new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("Asynic task complete");
    resolve();
  }, 2000);
});

promiseOne.then(function () {
  console.log("promise one consumed");
});

// shorter
new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("asynic two completed");
    resolve();
  }, 2000);
}).then(function () {
  console.log("promise two consumed");
});

// if returning data
const promiseThree = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve({ username: "samar", password: "1234" });
  }, 1000);
});

promiseThree.then((user) => {
  console.log(user);
});

const promiseFour = new Promise((resolve, reject) => {
  setTimeout(() => {
    let error = false;
    if (!error) {
      resolve({ username: "samar", password: "1234" });
    } else {
      reject("something went wrong");
    }
  }, 3000);
});

promiseFour
  .then((user) => {
    console.log(user);
    return user.username;
  })
  .then((username) => {
    console.log(username);
  })
  .catch((error) => {
    console.log("something went wrong", error);
  })
  .finally(() => console.log("always excute weather resolve or reject"));

// handle through asynic await
const promiseFive = new Promise((resolve, reject) => {
  setTimeout(() => {
    let error = true;
    if (!error) {
      resolve({ username: "samar", password: "1234" });
    } else {
      reject("something went wrong");
    }
  }, 3000);
});

async function consumedPromiseFive() {
  try {
    let response = await promiseFive;
    console.log(response);
  } catch (error) {
    console.log(error);
  }
}
consumedPromiseFive();

// fetch method return Promise
fetch("https://dummyjson.com/products")
  .then((products) => {
    const data = products.json();
    return data;
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
