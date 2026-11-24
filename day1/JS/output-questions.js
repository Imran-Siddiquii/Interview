// -

// 2. JavaScript – Output-based questions we practised
// We completed a 20-question JavaScript output assessment.

// The assessment covered these areas:
// Topic	What we practised
// Hoisting	Variable declarations and execution order
// Scope	Local and global variable access
// Type coercion	Automatic conversion between data types
// References	Objects and arrays referencing shared data
// Shallow copies	Copying objects and nested references
// this	How the calling context affects this
// Array methods	Understanding array transformations
// Promises	Promise execution and resolution
// Event loop	Asynchronous execution order
// Microtasks	Promise callbacks
// Timer tasks	setTimeout callbacks
// Async/await	Asynchronous function execution
// typeof	Identifying JavaScript value types

// Important examples we reviewed
// A. Type coercion
console.log("5" + 2);
console.log("5" - 2);


Output:
52
3


// The + operator performs string concatenation in this example, whereas - converts the string to a number.

// B. Shallow copy
const original = {
  name: "Imran",
  address: {
    city: "Delhi"
  }
};

const copy = { ...original };

copy.name = "Rahul";
copy.address.city = "Mumbai";

console.log(original.name);
console.log(original.address.city);


Output:
Imran
Mumbai


// The top-level object was copied, but the nested address object is still shared.

// C. Promise and timer execution
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");


Output:
Start
End
Promise
Timer


// We discussed why promise callbacks (microtasks) execute before timer callbacks (tasks) after the current synchronous code finishes.
// Topics to revise
// Based on the assessment and our discussion, these need additional practice:
// 1. Hoisting and variable shadowing.
// 2. Microtasks vs timer tasks.
// 3. Shallow copying and object references.
// 4. The this keyword.
// 5. JavaScript array methods.
// 6. Promises and async/await.
// 7. typeof and type coercion.
// We completed the assessment, but these topics should be revisited rather than considered fully mastered.