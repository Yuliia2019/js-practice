function getTodo() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .catch((err) => {
      console.log("Error in getTodo:", err);
      throw err;
    });
}

function getUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((res) => res.json())
    .catch((err) => {
      console.log("Error in getUser:", err);
      throw err;
    });
}

const allResult = Promise.all([getTodo(), getUser()]);
const raceResult = Promise.race([getTodo(), getUser()]);

allResult
  .then(([todo, user]) => {
    console.log("Promise.all:", todo, user);
  })
  .catch((err) => console.log("Promise.all error:", err));

raceResult
  .then((winner) => {
    console.log("Promise.race winner:", winner);
  })
  .catch((err) => console.log("Promise.race error:", err));
