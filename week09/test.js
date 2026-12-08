
const { greet } = require("./index");

const result = greet("Student");
const expected = "Hello, Student! Welcome to Week 09.";

if (result !== expected) {
    throw new Error("Test failed!");
}

console.log("Test passed!");
console.log(result);
