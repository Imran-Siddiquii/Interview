# Day 2 – JavaScript Fundamentals

**Status:** Completed  
**Focus:** Hoisting, Scope, Closures, `this`, and Function Methods

## Topics Covered

1. `var`, `let`, and `const`
2. Hoisting and Temporal Dead Zone (TDZ)
3. Function Scope vs Block Scope
4. Variable Shadowing
5. Closures and Lexical Environment
6. Closures with `setTimeout`
7. Private Variables Using Closures
8. The `this` Keyword
9. Regular Functions vs Arrow Functions
10. `call()`, `apply()`, and `bind()`

---

## 1. var, let, and const

JavaScript provides three ways to declare variables.

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Allowed | Not allowed in same scope | Not allowed in same scope |
| Reassignment | Allowed | Allowed | Not allowed |
| Hoisting | Yes | Yes | Yes |
| Initial value during creation | `undefined` | Uninitialized | Uninitialized |
| Temporal Dead Zone | No | Yes | Yes |

### var example

```javascript
var name = "Rahul";

var name = "Amit"; // Redeclaration allowed

name = "John"; // Reassignment allowed

console.log(name); // John
```

### let example

```javascript
let age = 25;

age = 30; // Allowed

// let age = 35; // SyntaxError in the same scope

console.log(age); // 30
```

### const example

```javascript
const name = "Rahul";

// name = "Amit"; // TypeError

console.log(name); // Rahul
```

**Important:** `const` prevents reassignment of the variable binding. It does not make objects or arrays immutable.

```javascript
const user = {
    name: "Rahul",
    age: 25
};

user.age = 30; // Allowed

console.log(user.age); // 30
```

---

## 2. Hoisting

Hoisting is JavaScript's behavior of processing declarations before executing the code in their scope.

Declarations are not literally moved to the top of the code.

### var hoisting

```javascript
console.log(name);

var name = "Rahul";

console.log(name);
```

**Output:**

```text
undefined
Rahul
```

Conceptually, JavaScript processes this as:

```javascript
var name;

console.log(name); // undefined

name = "Rahul";

console.log(name); // Rahul
```

The `var` declaration is hoisted and initialized with `undefined`.

### let and const hoisting

```javascript
console.log(name);

let name = "Rahul";
```

**Output:**

```text
ReferenceError
```

`let` and `const` declarations are hoisted, but they remain uninitialized until execution reaches their declarations.

---

## 3. Temporal Dead Zone (TDZ)

The Temporal Dead Zone is the period between entering a scope and executing the declaration of a `let` or `const` variable.

Accessing the variable during this period causes a `ReferenceError`.

```javascript
{
    console.log(name); // ReferenceError

    let name = "Rahul";

    console.log(name);
}
```

### Important differences

- `var` is initialized with `undefined` during creation.
- `let` and `const` remain uninitialized during creation.
- Accessing a `let` or `const` variable before initialization causes a `ReferenceError`.

---

## 4. Function Scope vs Block Scope

### var – Function Scope

A variable declared with `var` inside an `if` block is accessible outside that block, within the same function.

```javascript
function test() {
    var age = 20;

    if (true) {
        var age = 30;
    }

    console.log(age); // 30
}

test();
```

Both declarations refer to the same function-scoped variable.

### let – Block Scope

```javascript
function test() {
    let age = 20;

    if (true) {
        let age = 30;

        console.log(age); // 30
    }

    console.log(age); // 20
}

test();
```

The inner and outer `age` variables are separate bindings.

### for loop example

```javascript
for (var i = 0; i < 3; i++) {
    console.log(i);
}

console.log(i); // 3
```

With `let`:

```javascript
for (let i = 0; i < 3; i++) {
    console.log(i);
}

console.log(i); // ReferenceError
```

The `let` variable is accessible only within the loop's scope.

---

## 5. Variable Shadowing

Variable shadowing occurs when an inner scope declares a variable with the same name as a variable in an outer scope.

```javascript
let name = "Global";

function test() {
    let name = "Local";

    console.log(name); // Local
}

test();

console.log(name); // Global
```

The inner variable shadows the outer variable inside the function.

### Important interview example

```javascript
var name = "Global";

function test() {
    console.log(name);

    var name = "Local";

    console.log(name);
}

test();

console.log(name);
```

**Output:**

```text
undefined
Local
Global
```

**Explanation:**

- The local `var name` is hoisted within the function.
- It shadows the global variable.
- Its initial value is `undefined`.
- The assignment changes the local variable to `"Local"`.
- The global variable remains `"Global"`.

With `let`, accessing the local variable before initialization would cause a `ReferenceError` because of the TDZ.

---

## 6. Closures

A closure is created when an inner function retains access to variables from its outer lexical scope, even after the outer function has finished executing.

### Basic example

```javascript
function outer() {
    let name = "Rahul";

    function inner() {
        console.log(name);
    }

    return inner;
}

const result = outer();

result(); // Rahul
```

**Explanation:**

1. `outer()` creates a local variable named `name`.
2. The inner function accesses that variable.
3. `outer()` returns the inner function.
4. Even after `outer()` finishes, the inner function retains access to `name`.

### Closures retain variable bindings, not snapshots

```javascript
function test() {
    let count = 1;

    const print = () => {
        console.log(count);
    };

    count = 10;
    count = 20;

    return print;
}

const result = test();

result(); // 20
```

The closure reads the current value of the retained variable when it executes.

---

## 7. Closures with setTimeout

### Problem using var

```javascript
function test() {
    for (var i = 0; i < 3; i++) {
        setTimeout(function () {
            console.log(i);
        }, 1000);
    }
}

test();
```

**Output after approximately 1 second:**

```text
3
3
3
```

**Explanation:**

- `var` is function-scoped.
- All callbacks share the same `i` variable.
- The loop finishes before the callbacks execute.
- At that point, `i` is `3`.

### Solution using let

```javascript
function test() {
    for (let i = 0; i < 3; i++) {
        setTimeout(function () {
            console.log(i);
        }, 1000);
    }
}

test();
```

**Output:**

```text
0
1
2
```

`let` creates a separate iteration binding, allowing each callback to retain its own value.

### Solution using function parameters

```javascript
function test() {
    for (var i = 0; i < 3; i++) {
        printNumber(i);
    }
}

function printNumber(num) {
    setTimeout(function () {
        console.log(num);
    }, 1000);
}

test();
```

**Output:**

```text
0
1
2
```

Each function invocation gets its own parameter binding.

### Solution using IIFE

```javascript
function test() {
    for (var i = 0; i < 3; i++) {
        (function (num) {
            setTimeout(function () {
                console.log(num);
            }, 1000);
        })(i);
    }
}

test();
```

Each IIFE invocation creates a separate lexical environment containing its own `num`.

---

## 8. Private Variables Using Closures

Closures can be used to create private variables that cannot be accessed directly from outside the function.

```javascript
function counter() {
    let count = 0;

    return {
        increment: function () {
            count++;
        },

        getValue: function () {
            return count;
        }
    };
}

const counter1 = counter();

counter1.increment();
counter1.increment();

console.log(counter1.getValue()); // 2
```

The `count` variable cannot be accessed directly:

```javascript
console.log(counter1.count); // undefined
```

### Independent closure instances

```javascript
const counter1 = counter();
const counter2 = counter();

counter1.increment();
counter1.increment();

counter2.increment();

console.log(counter1.getValue()); // 2
console.log(counter2.getValue()); // 1
```

Each call to `counter()` creates a separate lexical environment.

**Key takeaway:** Different closure instances can maintain independent private state.

---

## 9. The this Keyword

The value of `this` in a regular function depends on how the function is called, not where it is defined.

### Object method

```javascript
const user = {
    name: "Rahul",

    greet: function () {
        console.log(this.name);
    }
};

user.greet(); // Rahul
```

Here, `this` refers to the object before the dot: `user`.

### Detached method

```javascript
const anotherGreet = user.greet;

anotherGreet();
```

When a method is detached, it no longer receives `user` as its `this`.

In strict mode or ES modules, `this` is `undefined` in this regular function call. In a non-strict browser script, it refers to the global object.

### Same method assigned to another object

```javascript
const user1 = {
    name: "Rahul",
    greet: function () {
        console.log(this.name);
    }
};

const user2 = {
    name: "Amit",
    greet: user1.greet
};

user2.greet(); // Amit
```

The same function uses the calling object as `this`.

---

## 10. Regular Functions vs Arrow Functions

| Feature | Regular Function | Arrow Function |
|---|---|---|
| Own `this` | Yes | No |
| `this` depends on call site | Yes | No |
| Inherits lexical `this` | No | Yes |
| Can use as constructor | Yes (when constructable) | No |
| Has its own `arguments` | Yes | No |

### Regular function inside an object method

```javascript
const user = {
    name: "Rahul",

    greet: function () {
        function inner() {
            console.log(this.name);
        }

        inner();
    }
};

user.greet();
```

The nested regular function does not inherit `this` from `greet()`.

### Arrow function inside an object method

```javascript
const user = {
    name: "Rahul",

    greet: function () {
        const inner = () => {
            console.log(this.name);
        };

        inner();
    }
};

user.greet(); // Rahul
```

The arrow function inherits `this` from the surrounding `greet()` method.

### Arrow function directly as an object method

```javascript
const user = {
    name: "Rahul",

    greet: () => {
        console.log(this.name);
    }
};

user.greet();
```

This does not use `user` as `this`. An arrow function has no own `this`; it inherits from its surrounding lexical scope.

**Important interview takeaway:** Avoid using arrow functions as object methods when you need `this` to refer to the object.

---

## 11. call(), apply(), and bind()

These three methods allow us to control the `this` value of a regular function.

### call()

- Invokes the function immediately.
- Accepts arguments individually.
- Allows us to specify `this`.

```javascript
function introduce(city, country) {
    console.log(
        `${this.name} lives in ${city}, ${country}`
    );
}

const user = {
    name: "Rahul"
};

introduce.call(user, "Delhi", "India");
```

**Output:**

```text
Rahul lives in Delhi, India
```

### apply()

- Invokes the function immediately.
- Accepts arguments as an array (or array-like object).
- Allows us to specify `this`.

```javascript
introduce.apply(user, ["Mumbai", "India"]);
```

**Output:**

```text
Rahul lives in Mumbai, India
```

### bind()

- Does not invoke the function immediately.
- Returns a new function.
- Permanently binds the specified `this` value for that bound function.
- Can preset arguments.

```javascript
const newGreet = introduce.bind(user, "Delhi");

newGreet("India");
```

**Output:**

```text
Rahul lives in Delhi, India
```

### Difference between call, apply, and bind

| Method | Executes immediately? | Arguments |
|---|---|---|
| call() | Yes | Individual arguments |
| apply() | Yes | Array / array-like |
| bind() | No | Individual arguments; returns a function |

### bind() cannot be overridden using call()

```javascript
const user1 = {
    name: "Rahul"
};

const user2 = {
    name: "Amit"
};

function greet() {
    console.log(this.name);
}

const boundGreet = greet.bind(user1);

boundGreet.call(user2); // Rahul
```

Once a regular function is bound, later `call()` or `apply()` calls cannot change its bound `this`.

### Arrow functions and call/apply/bind

Arrow functions do not have their own `this`, so these methods cannot change their `this` value.

```javascript
const user = {
    name: "Rahul"
};

const greet = () => {
    console.log(this.name);
};

greet.call(user);
```

The arrow function continues to use its lexically inherited `this`.

---

## 12. Important Interview Takeaways

- `var` is function-scoped, whereas `let` and `const` are block-scoped.
- Hoisting does not literally move declarations in the source code.
- `var` is initialized with `undefined`; `let` and `const` remain uninitialized during the TDZ.
- Variable shadowing means an inner variable hides an outer variable.
- Closures retain access to their outer lexical environment.
- Closures retain variable bindings, not fixed snapshots of values.
- Each function invocation can create an independent closure environment.
- Closures can be used to implement private variables.
- `var` in a loop shares one binding; `let` creates per-iteration bindings.
- A regular function's `this` depends on its call site.
- Arrow functions inherit `this` from their lexical environment.
- `call()` and `apply()` invoke immediately; `bind()` returns a new function.
- A bound function's `this` cannot be replaced by another `call()` or `apply()`.

---

## 13. Day 2 Completion Summary

| Area | Status |
|---|---|
| var, let, const | Completed |
| Hoisting and TDZ | Completed |
| Function and block scope | Completed |
| Variable shadowing | Completed |
| Closures | Completed |
| Closures with setTimeout | Completed |
| Private variables using closures | Completed |
| this keyword | Completed |
| Regular vs arrow functions | Completed |
| call(), apply(), bind() | Completed |
| Mixed assessment | Skipped |

**Day 2 Result:** Successfully covered the planned JavaScript concepts with code examples, output prediction, explanations, and practical exercises.

**Next:** Day 3 – Continue JavaScript interview preparation.