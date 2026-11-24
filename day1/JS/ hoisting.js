// 1.3 Hoisting
// We studied how JavaScript handles variable and function declarations before executing code.

// Example:
console.log(a);
var a = 10;


// Output: undefined


// This happens because the var declaration is processed during the creation phase, while its assignment happens during execution.

// With let and const:
console.log(a);
let a = 10;


// This produces a ReferenceError because the variable is in the Temporal Dead Zone (TDZ) until its declaration is evaluated.

// We also discussed function declarations and how they can be called before their declaration appears in the source code.

// Important distinction:
// Declaration	Before declaration
// var	Accessible as undefined
// let	ReferenceError
// const	ReferenceError
// Function declaration	Can be called

// 1.4 Variable Shadowing
// We discussed what happens when an inner scope declares a variable with the same name as an outer scope.
let name = "Imran";

function showName() {
  let name = "Rahul";
  console.log(name);
}

showName();

console.log(name);


// Output:
// Rahul
// Imran


// The local variable shadows the outer variable inside the function. It does not change the outer variable.
// 1.5 Lexical Scope
// Lexical scope means that a function's access to variables is determined by where the function is written in the code.
const name = "Imran";

function outer() {
  const age = 25;

  function inner() {
    console.log(name);
    console.log(age);
  }

  inner();
}

outer();


// The inner() function can access variables from its own scope and the surrounding lexical scopes.