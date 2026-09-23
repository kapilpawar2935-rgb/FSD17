const loginPromise = new Promise((resolve, reject) => {
  let id = "kapil";
  let password = "12345";

  if (id === "kapil" && password === "12345") {
    resolve("Login Successful!");
  } else {
    reject("Invalid ID or Password!");
  }
});

loginPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });



  