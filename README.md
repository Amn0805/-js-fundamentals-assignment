#   Section A - Interview-Style Conceptual Questions 

## A1. What is the Difference Between `var`, `let`, and `const` in JavaScript?

`var`, `let`, and `const` are used to declare variables in JavaScript, but they differ in **scope**, **hoisting**, **TDZ (Temporal Dead Zone)**, **re-assignment**, and **re-declaration** behavior.

| Feature | `var` | `let` | `const` |
|----------|--------|--------|---------|
| Scope | Function Scope or Global Scope | Block Scope (`{}`) | Block Scope (`{}`) |
| Hoisting | Hoisted and initialized with `undefined` | Hoisted but in TDZ | Hoisted but in TDZ |
| Re-declaration | Allowed | Not Allowed | Not Allowed |
| Re-assignment | Allowed | Allowed | Not Allowed |
| TDZ | No | Yes | Yes |

---

## 1. Scope

Scope refers to the area of a program where a variable can be accessed or used.

### `var` (Function/Global Scope)

```js
function test() {
    if (true) {
        var a = 10;
    }

    console.log(a); // 10
}
```

### `let` & `const` (Block Scope)

```js
if (true) {
    let age = 30;
    console.log(age); // 30
}
```

```js
if (true) {
    let b = 20;
    const c = 30;
}

console.log(b); // Error
console.log(c); // Error
```

---

## 2. Hoisting

Hoisting is JavaScript's behavior of moving declarations to the top of their scope before code execution.

All three variables are hoisted, but they behave differently.

### `var`

```js
console.log(name);

var name = "Amna";  // undefined
```

JavaScript internally treats it roughly like this:

```js
var name; // declaration hoisted

console.log(name); // undefined

name = "Amna";
```

### Why is there no error?

Because JavaScript already knows that `name` exists due to hoisting and initializes it with `undefined`.

---

### `let`

```js
console.log(b); // ReferenceError

let b = 20;
```

**Reason:**

`let` is hoisted, but it remains inside the **Temporal Dead Zone (TDZ)** until the declaration line is reached.

JavaScript knows the variable exists but does not allow access before initialization.

---

### `const`

```js
console.log(age); // ReferenceError

const age = 20;
```

**Reason:**

Same as `let`. It is hoisted but remains in the TDZ until initialization.

---

## 3. Temporal Dead Zone (TDZ)

The **Temporal Dead Zone (TDZ)** is the period between entering a scope and the variable declaration where the variable exists but cannot be accessed.

```js
console.log(name); // ReferenceError

let name = "Ali";
```

### Key Point

- `let` and `const` have a TDZ.
- `var` does not have a TDZ.

---

## 4. Re-declaration and Re-assignment

### Re-declaration

Declaring the same variable again using the same variable name.

### Re-assignment

Changing the value of an existing variable.

---

### `var`

```js
var age = 20;

var age = 25; // Allowed
age = 30;     // Allowed
```

---

### `let`

```js
let age = 20;

// let age = 25; // Error

age = 30; // Allowed
```

---

### `const`

```js
const age = 20;

// const age = 25; // Error
// age = 30;       // Error
```

---

## Which Should You Use?

- ✅ Use `const` by default.
- ✅ Use `let` when the value needs to change.
- ❌ Avoid `var` in modern JavaScript because of its function scope and hoisting-related issues.

---

## Interview Question: Is `let` Hoisted?

**Answer:** Yes, `let` is hoisted.

However, it is placed inside the **Temporal Dead Zone (TDZ)** and cannot be accessed before its declaration, unlike `var`, which is initialized with `undefined`.

```js
console.log(a); // ReferenceError

let a = 10;
```

### Conclusion

`let` is hoisted, but access before initialization is blocked by the TDZ.

---

## A2. What is the V8 Engine? What Does It Mean That JavaScript Is Single-Threaded?

##  What is V8?

**V8** is Google's open-source JavaScript engine written in **C++**.

It is responsible for executing JavaScript code efficiently by converting it into machine code.

### Environments That Use V8

-   Chrome Browser
-   Node.js
-   Other JavaScript runtimes

---

##  What is JIT (Just-In-Time) Compilation?

**JIT (Just-In-Time) Compilation** means that V8 converts JavaScript code into machine code while the program is running.

This significantly improves performance because machine code executes much faster than interpreted code.

### Simple Flow

```text
JavaScript Code
       ↓
 Parsed by V8
       ↓
 Executes Initially
       ↓
 Frequently Used (Hot) Code Detected
       ↓
 JIT Compiles to Machine Code
       ↓
 Faster Execution
```

### In Simple Terms

```text
Code starts as text
        ↓
Runs normally
        ↓
V8 identifies frequently executed code
        ↓
Compiles it into machine code
        ↓
Future executions become much faster
```

---

##  What Does Single-Threaded Mean?

JavaScript is **single-threaded**, meaning it has:

- One Call Stack
- One Main Thread
- One task executed at a time

JavaScript executes code sequentially from top to bottom.

### Example

```js
console.log("A");
console.log("B");
console.log("C");
```

### Output

```text
A
B
C
```

Since JavaScript has only one call stack, it executes each statement one after another.

---

##  How Does JavaScript Handle Asynchronous Tasks?

Even though JavaScript is single-threaded, it can handle asynchronous operations using:

### Components

#### Call Stack

Executes synchronous JavaScript code.

#### Web APIs

Browser-provided features such as:

- `setTimeout`
- `fetch`
- DOM Events

These run outside the JavaScript engine.

####  Callback Queue (Task Queue)

Stores completed asynchronous callbacks until they can be executed.

#### Event Loop

Continuously checks:

```text
Is the Call Stack empty?
        ↓
Yes
        ↓
Move callback from Queue to Stack
        ↓
Execute callback
```

---

##  Async Flow

```text
setTimeout(fn, 1000)
          ↓
      Web API
          ↓
 Waits 1 Second
          ↓
  Callback Queue
          ↓
    Event Loop
          ↓
    Call Stack
          ↓
 Executes fn()
```

---

## Example

```js
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 1000);

console.log("End");
```

### Output

```text
Start
End
Timer
```

### Why?

1. `"Start"` executes immediately.
2. `setTimeout()` is sent to the Web API.
3. `"End"` executes immediately.
4. After 1 second, the callback moves to the Callback Queue.
5. The Event Loop pushes it to the Call Stack.
6. `"Timer"` gets printed.

---

##  Interview Question

### If JavaScript is Single-Threaded, Is Node.js Also Single-Threaded?

**Answer:**

JavaScript execution inside Node.js is single-threaded because it uses a single Call Stack.

However, Node.js uses **libuv** (a multi-threaded C++ library) behind the scenes to handle:

- File System Operations
- Network Requests
- Database Queries
- Timers

This allows Node.js to perform non-blocking I/O operations efficiently.

### One-Line Interview Answer
 JavaScript execution in Node.js is single-threaded, but Node.js uses libuv's thread pool and event loop to handle asynchronous I/O operations concurrently.

---


## A3 Explain the 8 JavaScript data types. What is type coercion — implicit vs explicit?

##  The 8 JavaScript Data Types

JavaScript has **8 data types**.

| Type Category | Types |
|--------------|--------|
| **7 Primitive Types** | `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint` |
| **1 Non-Primitive Type** | `object` (includes arrays, functions, dates, etc.) |

---

##  Primitive Data Types

### 1. String

```js
const name = "Amna";
```

### 2. Number

```js
const age = 22;
```

### 3. Boolean

```js
const isStudent = true;
```

### 4. Null

```js
const data = null;
```

### 5. Undefined

```js
let value;
console.log(value); // undefined
```

### 6. Symbol

```js
const id = Symbol("id");
```

### 7. BigInt

```js
const bigNumber = 12345678901234567890n;
```

---

##  Non-Primitive Data Type

### Object

```js
const user = {
    name: "Amna",
    age: 22
};
```

Arrays, functions, dates, maps, and regex are also objects.

---

##  The Famous `typeof null` Bug

```js
typeof null;
```

### Output

```js
"object"
```

### Why Is It a Bug?

- `null` is a primitive value.
- It is **not** an object.
- Due to a bug in JavaScript's first implementation (1995), `typeof null` returns `"object"`.

The bug was never fixed because it would break existing code.

### Correct Behavior

```js
typeof undefined; // "undefined"
```

---
#  Type Coercion

Type coercion means converting one data type into another.

```text
           Type Coercion
                 │
        ┌────────┴────────┐
        │                 │
    Implicit          Explicit
```

 | Term     | Meaning                                                                     |
| -------- | --------------------------------------------------------------------------- |
| Implicit | Happens automatically behind the scenes (JS engine does it)  |
| Explicit | Happens manually when you write code (you do it)             |

##  Implicit Coercion

JavaScript performs the conversion automatically.

### Example 1

```js
'5' + 2;      // "52"
'5' - 2;      // 3
true + 1;     // 2
```

### What Happens?

```text
'5' + 2
String + Number
↓
Number converted to String
↓
"52"
```

---

### Example 2

```js
if ('0') {
    console.log("Runs");
}
```

```js
'' == false; // true
```

JavaScript automatically converts values before evaluation.

---

##  Explicit Coercion

The developer manually converts the type.

### Number()

```js
Number("123");
```

Output:

```js
123
```

---

### String()

```js
String(123);
```

Output:

```js
"123"
```

---

### Boolean()

```js
Boolean(1);
```

Output:

```js
true
```

---

# ⚔️ `==` vs `===`

| Operator | Behavior | Safe? |
|-----------|-----------|--------|
| `==` | Performs type coercion before comparison | ❌ Risky |
| `===` | Checks both value and type | ✅ Safe |

---

## Why `==` Can Be Dangerous

```js
'5' == 5;      // true
[] == 0;       // true
```

These results happen because JavaScript performs implicit coercion.

---

## Why `===` Is Safer

```js
'5' === 5;      // false
null === false; // false
```

No automatic conversion occurs.

---

## A4 What is the difference between primitive and non-primitive (reference) data types in JavaScript? How are they stored in memory?

| Aspect     | Primitive                                                                                  | Non-Primitive (Reference)                                      |
| ---------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Types      | 7 primitives: string, number, boolean, null, undefined, symbol, bigint  | Objects: object, array, function, date, regexp  |
| Storage    | Stack (stored by value)                                                     | Heap (stored by reference)             |
| Mutability | Immutable — cannot change after creation                                | Mutable — can change after creation g           |
| Copy       | Independent copy of value                                                   | Copied by reference (same object)            |
| Methods    | No methods/properties                                                   | Has methods/properties            |
| Value      | Contains actual value                                                      | Contains memory address/reference         |

## Memory Visualization

```text
Primitive

Stack
┌─────┐
│ a=5 │
└─────┘
```

```text
Reference Type

Stack                Heap
┌─────────┐          ┌────────────────┐
│ obj → ● ├─────────►│ { name:"Amna"} │
└─────────┘          └────────────────┘
```

---

## 1. Copying a Primitive Variable

When you copy a primitive, JavaScript creates an independent copy of the value:

```js
let a = 5;
let b = a;  // b gets a COPY of value 5

b = 10;     // Change b

console.log(a); // 5 ← ORIGINAL UNCHANGED
```

**What happens:** New memory location created with duplicate value. Both variables are independent.

---

## 2. Copying a Reference Variable (Object/Array)

When you copy a reference variable, JavaScript copies the reference address (not the actual object):

```js
let obj1 = { name: 'Amna' };

let obj2 = obj1;  // obj2 gets REFERENCE to same object (address 2000)

obj2.name = 'Ali'; // Mutate through obj2

console.log(obj1.name); // 'Ali' ← ORIGINAL MODIFIED!
```

**What happens:** Both variables point to the same object in Heap memory.

---

## 3. Code Example: Copied Object Mutation Affects Original

```js
// Create original object
const original = {
    age: 25,
    name: 'Amna'
};

// Copy reference variable
const copied = original;  // Both point to same object in heap

// Mutate through copied variable
copied.age = 30;
copied.name = 'Ali';

// Check original — it's MODIFIED!
console.log(original.age);   // 30 ← CHANGED!
console.log(original.name);  // 'Ali' ← CHANGED!

// Verify they're the same object
console.log(original === copied);   // true
```

---

## Key Comparison Table

| Aspect | Primitive | Non-Primitive |
|----------|------------|---------------|
| Storage | Stack (direct value) | Heap (via reference) |
| Copy behavior | Independent copy | Shared reference |
| Mutability | Immutable | Mutable |
| Example | `let x = 5` | `let obj = {x: 5}` |

---

## Interview Question

### Are arrays primitive or non-primitive?

Arrays are objects in JavaScript, therefore they are non-primitive, stored in the heap, and copied by reference.

---

## A5. What is Pass by Value vs Pass by Reference? Is JavaScript Truly Pass by Reference?

JavaScript handles variables in different ways when passing them to functions. Variables in JavaScript can either be passed by value or passed by reference, depending on the type of data they hold.

### Pass by Value vs Pass by Reference

| Aspect | Pass by Value | Pass by Reference |
|----------|--------------|------------------|
| What's passed | Copy of the value | Address/location of the variable |
| Memory | Two separate locations (original + copy) | Only one shared location |
| Effect of changes | Changes don't affect original | Changes affect original |
| Variables | Independent variables with same value | Same variable (caller and callee use same one) |
| Use Cases | Numbers, strings, booleans, etc. | Arrays, objects, functions |

---

## 1. What Happens When a Primitive is Passed to a Function

Primitives are passed by value — a copy of the value is passed:

```js
let n = 10;

function modify(x) {
    x = 20;
    console.log("Inside function: ", x);
}

modify(n);

console.log("Outside function: ", n);
```

---

### Output

```text
Inside function: 20
Outside function: 10
```

---

### Explanation

The value of `n` (10) is copied to `x`.

Modifying `x` inside the function does not affect `n` because `x` is a separate copy.

---

## 2. What Happens When an Object is Passed to a Function

Objects behave differently — the reference is passed:

```js
let obj = {
    name: "Jack"
};

function modify(obj) {
    obj.name = "Tom";
    console.log("Inside function : ", obj.name);
}

modify(obj);

console.log("outside function : ", obj.name);
```

---

### Output

```text
Inside function : Tom
outside function : Tom
```

---

In this example the `obj` reference is passed to the function, allowing changes to the original object.

---

## 3. The Key Nuance: JS Passes the REFERENCE BY VALUE

No. JavaScript is not truly pass by reference.

JavaScript always passes arguments by value. For objects, JavaScript passes the reference address by value.

This is called **"Reference by Value."**

### What does this mean?

| Concept | Explanation |
|----------|-------------|
| Pass by value | A copy is made |
| For objects | The "value" being copied is the reference address |
| Result | Function gets a copy of the address → both point to same object |

---

## 4. Proof: Reassigning obj Inside Function Does NOT Change Original

```js
let user = {
    name: "Ali"
};

function changePerson(person) {
    person = {
        name: "Ahmed"      // Reassigning
    };
}

changePerson(user);

console.log(user.name);
```

---

### Output

```js
Ali
```

---

### Why?

Initially:

```js
user  ----\
           ----> { name: "Ali" }
person ----/
```

---

After reassignment:

```js
user ----------> { name: "Ali" }

person --------> { name: "Ahmed" }
```

---

`person` now points to a new object, but `user` still points to the old one.

---

## 5. Proof: Mutating obj.property DOES Affect the Original

```js
let user = {
    name: "Ali"
};

function changeName(person) {
    person.name = "Ahmed";
}

changeName(user);

console.log(user.name);
```

---

### Output

```js
Ahmed
```

---

### Why?

Both `user` and `person` point to the same object.

```js
user  ----\
           ----> { name: "Ali" }
person ----/
```

When `person.name` changes, the same object is modified.

---

## Key Comparison Table

| Action | Effect on Original | Why? |
|----------|------------------|--------|
| Primitive passed | No change | Independent copy of value |
| Object property mutated | CHANGED | Both point to same object |
| Object reassigned | No change | Reassigning local reference copy |

---

## Conclusion

JavaScript does not pass objects by reference. Instead, it passes a copy of the object's reference (address).

Therefore:

- Mutating object properties affects the original object.
- Reassigning the object does not affect the original object.

This behavior is known as **Reference by Value**.

---

## Interview Question

### "Are objects passed by reference in JavaScript?"

### To answer:

No. JavaScript passes the object's reference by value (**Reference by Value**). That's why property mutations affect the original object, but reassigning the parameter does not.

---


## A6. What is a Function in JavaScript? Explain Function Declaration with Syntax, Hoisting Behaviour, Return Values, and Parameters.

### 1. Define a Function — What Problem Does It Solve?

A function is a reusable block of code that performs a specific task.

### Problems it solves:

- Code repetition — Write once, use multiple times
- Organization — Break complex code into manageable parts
- Maintainability — Change one place, update everywhere
- Modularity — Isolate logic for testing and debugging

---

## 2. Correct Syntax of a Function Declaration with Parameters

```js
function functionName(parameter1, parameter2, parameter3) {
  // code to execute
  return result;  // optional
}
```

---

### Example

```js
function validateAge(age) {
  if (age < 18) {
    return 'Too young';
  }

  return 'Adult';
}
```

---

## 3. Is a Function Declaration Hoisted? Can You Call It Before It's Defined?

Yes, function declarations are fully hoisted (entire function is moved to top).

### Can you call it before defined?

 Yes!

```js
// Call function BEFORE it's defined
console.log(validateAge(25)); // Works! Returns 'Adult'

function validateAge(age) {
  if (age < 18) {
    return 'Too young';
  }

  return 'Adult';
}
```

---

### Why it works

JavaScript moves the entire function definition to the top before executing code.

---

## 4. Difference Between a Parameter and an Argument

| Term | Definition | Location | Example |
|--------|------------|-----------|---------|
| Parameter | Variable name in function definition | Inside function signature | `age` in `function validateAge(age)` |
| Argument | Actual value passed when calling function | At function call | `25` in `validateAge(25)` |

### Example

```js
// Parameter: age (variable name)
function validateAge(age) {           // ← 'age' is PARAMETER
  return age >= 18 ? 'Adult' : 'Too young';
}

// Argument: 25 (actual value)
validateAge(25);                      // ← '25' is ARGUMENT
```

---

## 5. What Does a Function Return if No return Statement is Written?

A function returns `undefined` by default if no return statement is written.

```js
function noReturn() {
  console.log('Hello');
  // No return statement
}

noReturn(); // undefined
```

---

```js
function emptyReturn() {
  return;  // Empty return
}

emptyReturn(); // undefined
```

---

## 6. Real-World Example: Function That Validates a User's Age

```js
function validateUserAge(age) {

  // Check if age is provided
  if (age === undefined || age === null) {
    return 'Error: Age required';
  }

  // Check if age is a number
  if (typeof age !== 'number') {
    return 'Error: Age must be a number';
  }

  // Check for valid age range
  if (age < 0 || age > 150) {
    return 'Error: Invalid age (0-150)';
  }

  // Check if user is adult or minor
  if (age < 18) {
    return 'Rejected: Too young (must be 18+)';
  }

  // User is adult
  return 'Approved: Adult user';
}

// Usage examples:
console.log(validateUserAge(15));   // 'Rejected: Too young (must be 18+)'
console.log(validateUserAge(25));   // 'Approved: Adult user'
console.log(validateUserAge('20')); // 'Error: Age must be a number'
console.log(validateUserAge(175));  // 'Error: Invalid age (0-150)'
console.log(validateUserAge());     // 'Error: Age required'
```

---

## Important Notes About Functions in JavaScript

### Functions Are Also Objects

Functions in JavaScript have special properties because they are objects.

| Property | Description | Example |
|----------|-------------|---------|
| `.name` | Function's name | `validateAge.name → 'validateAge'` |
| `.length` | Number of parameters | `validateAge.length → 1` |
| `.prototype` | Base object for inheritance | `function.prototype` |

### Examples

```js
function validateAge(age) {
  return age >= 18;
}

console.log(validateAge.name);   // 'validateAge'
console.log(validateAge.length); // 1 (one parameter)
```

---

## Function Type Checks

```js
// Function is a typeof 'function'
typeof validateAge === 'function';  // ✅ true

// But also instanceof Object
validateAge instanceof Object;      // ✅ true
```

---

### Why this matters

Functions can have methods added:

```js
function sayHi() {
  console.log('Hi');
}

// Add custom property
sayHi.customProperty = 'Hello';

// Add custom method
sayHi.sayHello = function() {
  console.log('Hello');
};

sayHi();                           // 'Hi'
console.log(sayHi.customProperty); // 'Hello'
sayHi.sayHello();                  // 'Hello'
```

---

## Conclusion

| Aspect | Function Declaration |
|----------|----------------------|
| Hoisting | ✅ Fully hoisted (can call before defined) |
| Returns | Value from return, or `undefined` if no return |
| Parameters | Variable names in definition |
| Arguments | Actual values passed at call time |
| Type | `typeof function(){} === 'function'` |
| Object | `instanceof Object === true` |

This demonstrates that functions are special objects in JavaScript with both executable code and object properties.

---
