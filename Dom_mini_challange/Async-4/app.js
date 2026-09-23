const loginPromise = new Promise((resolve, reject) => {
  let id = "admin12@google.com";
  let password = "Admine@24";

  if (id === "admin12@google.com" && password === "Admine@24") {
    resolve("Login Successful!");
  } else {
    reject("Invalid ID or Password!");
  }
});


  