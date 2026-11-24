// 1.1 Execution Context
// We studied how JavaScript executes code.

// An execution context is the environment in which JavaScript code runs. It keeps track of variables, functions, and the code currently being executed.

// We covered two main types:

// Global Execution Context (GEC)
// - Created when JavaScript starts executing a program.
// - Executes code that is not inside a function.
// - Creates the global environment.
// - In a browser, the global object is window.
// Example:
var name = "Imran";

function greet() {
  console.log("Hello");
}

greet();


// Here, the global execution context is created first. It handles the name variable, the greet function declaration, and the function call.

// Function Execution Context (FEC)
// - Created whenever a function is called.
// - Has its own local variables and execution environment.
// - Gets pushed onto the call stack.
// - Is removed from the stack after execution finishes.
// Example:
function first() {
  const a = 10;
  second();
}

function second() {
  const b = 20;
  console.log(b);
}

first();


// When first() executes, its execution context is created. When it calls second(), another context is created and placed above it.



// 1.2 Call Stack
// We learned that JavaScript uses a call stack to manage function execution.

// It follows the LIFO principle – Last In, First Out.

// For example:
function one() {
  two();
}

function two() {
  three();
}

function three() {
  console.log("Hello");
}

one();


// Execution order:
// Call stack progression
// 1. Global Execution Context is created.
// 2. one() is pushed onto the stack.
// 3. two() is pushed onto the stack.
// 4. three() is pushed onto the stack.
// 5. three() finishes and is removed.
// 6. two() finishes and is removed.
// 7. one() finishes and is removed.

// Important interview question: What happens when a function calls another function?

// Answer: A new execution context is created and pushed onto the call stack. Once that function finishes, its context is popped from the stack.