async function getTodo() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const todo = await response.json();
        return todo;
    } catch (error) {
        console.log("Error in getTodo:", error);
        throw error;
    }
}

async function getUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const user = await response.json();
        return user;
    } catch (error) {
        console.log("Error in getUser:", error);
        throw error;
    }
}

const allResult = Promise.all([getTodo(), getUser()]);
const raceResult = Promise.race([getTodo(), getUser()]);

allResult
    .then(([todo, user]) => {
        console.log("ALL:", todo, user);
    })
    .catch((err) => console.log("ALL error:", err));

raceResult
    .then((winner) => {
        console.log("RACE winner:", winner);
    })
    .catch((err) => console.log("RACE error:", err));
