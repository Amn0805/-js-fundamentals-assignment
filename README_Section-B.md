#   Section B - Coding Questions 

## B1 Predict the output AND explain why — then fix all the bugs.

### Question Read the following code carefully. For each console.log, write what it outputs and WHY. Then rewrite the
corrected version of the full code block.

```js
// Part 1 : Predict and explain

console.log(a);       // undefined : Because JavaScript already knows that `a` exists due to hoisting and initializes it with `undefined`.

console.log(b);   // reference error: let is hoisted but it is in temporal dead zone(TDZ) - js knows that varibale exist but does not allow access until the decleartion/initialization reached. 

console.log(c);   // reference error: same reason as let 

var a = 10;
let b = 20;
const c = 30;

// Part 2: Predict

var a = 99;      // re-declaring var allowed there is no error 

let b = 88;      // re-declaring let not allowed in the same scope - syntax error 'b' has been declared  

const c = 77;    // re-declaring const not allowed in the same scope - syntax error 'b' has been declared 

// Part 3 

const user = { name: 'Asad' };     // Object creation

user.name = 'Ali'; //  allowed beacuse object properties modified here

user = {}; // not allowed - TypeError- Reassignment to const varibale 
```
---
![Screenshot](./outputs/b1.png)

---

### Corrected Version:
```js
var a = 10 ;
let b = 20 ;
const c = 30 ;

console.log(a);
console.log(b);
console.log(c);

//Re-assignment instead of re-declaration

b = 40; 

// const can't be  reassigned but we can create a new variable instead
 
const newValue  = 50;

// object
const  myName = 
{
    name : "Amna"
}
myName.name = "Aleeha";
console.log(myName);

```
![Screenshot](./outputs/b1.output.png)

---

### What was the question?

This question checks the behavior of var, let, and const regarding hoisting, TDZ (Temporal Dead Zone), re-declaration, and object mutation.


### Why this answer?

- `var` is hoisted and initialized with undefined.
- `let` and `const` are hoisted but stay in the TDZ until declaration.
- `var` can be re-declared.
- `let` and `const` cannot be re-declared in the same scope.
- `const` objects can have their properties modified, but the variable itself cannot be reassigned.

---


## B2 Write a function typeAnalyser(value) that accepts any value and returns a detailed report.

### Question The function should return an object describing the input. Requirements below:

```js
// Write the function typeAnalyser(value) that returns:
{
input: the original value,
typeofResult: what typeof returns,
isArray: true/false,
isNull: true/false,
toNumber: Number(value),
toBoolean: Boolean(value),
toString: String(value)
}
// Test it with ALL of these values:
typeAnalyser(42)
typeAnalyser('hello')
typeAnalyser(null)
typeAnalyser([])
typeAnalyser(undefined)
typeAnalyser(true)
typeAnalyser(0)
typeAnalyser('')
```
---

### Corrected Version:

```js
function typeAnalyser(value){
    return {
        input : value,                            //show input that user's enter

        typeofResult : typeof value,             //chk type of the value 

        isArray : Array.isArray(value),         //chk if the given value is array or not 

        isNull : value === null,               // chk if the value is null or not 

        toNumber : Number(value),             // covert into number

        toBoolean : Boolean(value),          // convert to boolean 

        toString : String(value),
    }
}
```
---

#### **Testing**

```js
console.log(typeAnalyser(42));
```
---
![Screenshot](./outputs/b2.42.png)

----
### Reason

- typeof 42 returns "number" because 42 is a numeric value.
- isArray is false because 42 is not an array.
- isNull is false because the value is not null.
- Number(42) returns 42.
- Boolean(42) returns true because non-zero numbers are truthy.
- String(42) converts the number into the string "42".

---

```js
console.log(typeAnalyser('hello'));
```
---
![Screenshot](./outputs/b2.str.png)

----

### Reason

- typeof returns "string" because 'hello' is text.
- isArray is false because it is not an array.
- isNull is false because the value is not null.
- Number('hello') returns NaN because the string cannot be converted into a valid number.
- Boolean('hello') returns true because non-empty strings are truthy.
- String('hello') remains "hello".

---

```js
console.log(typeAnalyser(null));
```

---
![Screenshot](./outputs/b2.null.png)

----

### Reason

- typeof null returns "object". This is a well-known historical JavaScript bug that has been kept for backward compatibility.
- isNull is true because the value is exactly null.
- Number(null) returns 0.
- Boolean(null) returns false because null is a falsy value.
- String(null) returns "null".

---

```js
console.log(typeAnalyser([]));
```
---
![Screenshot](./outputs/b2.arr.png)

----

### Reason

- typeof [] returns "object" because arrays are objects in JavaScript.
- Array.isArray([]) returns true, so isArray is true.
- isNull is false.
- Number([]) returns 0 because an empty array converts to an empty string and then to 0.
- Boolean([]) returns true. An empty array is truthy in JavaScript.
- String([]) returns an empty string.

---
```js
console.log(typeAnalyser(undefined));
```
---
![Screenshot](./outputs/b2.und.png)

----

### Reason

- typeof undefined returns "undefined".
- isArray is false.
- isNull is false because undefined and null are different values.
- Number(undefined) returns NaN.
- Boolean(undefined) returns false because undefined is falsy.
- String(undefined) returns "undefined".

---
```js
console.log(typeAnalyser(true));
```
---
![Screenshot](./outputs/b2.bool.png)

----

### Reason

- typeof true returns "boolean".
- isArray is false.
- isNull is false.
- Number(true) returns 1.
- Boolean(true) remains true.
- String(true) returns "true".

---
```js
console.log(typeAnalyser(0));
```
---
![Screenshot](./outputs/b2.0.png)

----

### Reason

- typeof 0 returns "number".
- isArray is false.
- isNull is false.
- Number(0) remains 0.
- Boolean(0) returns false because 0 is a falsy value.
- String(0) returns "0".

----
```js
console.log(typeAnalyser(''));
```
---
![Screenshot](./outputs/b2.''.png)

----

### Reason

- typeof '' returns "string".
- isArray is false.
- isNull is false.
- Number('') returns 0 because an empty string converts to 0.
- Boolean('') returns false because an empty string is falsy.
- String('') remains an empty string.

----
### What was the question?

This question checks understanding of JavaScript data types, typeof, arrays, null values, type coercion, and truthy/falsy values.

### Why this answer?
- The function accepts any value and returns:
- The original input
- The result of typeof
- Whether the value is an array
- Whether the value is null
- Number conversion
- Boolean conversion
- String conversion
- This demonstrates JavaScript type checking and coercion behavior.

---


## B3  Write a function calculateDiscount(price, userType, isMember) that returns the final price after discount.

### DISCOUNT RULES (apply in this order):

 1. If price is not a number or is <= 0 → return 'Invalid price'
 2. Admin users always get 50% off
 3. If price > 1000 → 20% off
 4. If price > 500 → 10% off
 5. Members (isMember === true) get an additional 5% off
 (applied AFTER the above discounts)
 6. Final price must not go below 1 (minimum price is 1)
 7. Return the final price rounded to 2 decimal places

**Test cases you MUST include:**

 calculateDiscount(1200, 'user', false) // → 960
 calculateDiscount(1200, 'user', true) // → 912
 calculateDiscount(600, 'admin', true) // → 270
 calculateDiscount(-50, 'user', false) // → 'Invalid price'
 calculateDiscount('abc','user', false) // → 'Invalid price'

---

### Corrected Version:
```js
function calculateDiscount(price, userType, isMember){
    
    if(typeof price !== "number" || price <= 0 ){
        return "Invalid Price";
    }

    if( userType === "admin"){            //Admin discount
      price = price * 0.5; 
    }

    else if(price > 1000){            // price based discount
        price = price * 0.8;
    }
    else if(price > 500){
        price = price * 0.9;
    }

     if(isMember === true){          //members discount
        price = price * 0.95
    }
    if(price <1 ){           //minimum price  
        price = 1;
    }
    return Number(price.toFixed(2));
}

console.log(calculateDiscount(1200, "user", false));

console.log(calculateDiscount(1200, "user", true));

console.log(calculateDiscount(600, "admin", true));

console.log(calculateDiscount(-50, "user", false));

console.log(calculateDiscount("abc", "user", false));
```
---

![Screenshot](./outputs/b3.png)

---

### Output Explanation

#### Test 1

calculateDiscount(1200, "user", false)

- Price is valid.
- User is not admin.
- Price is greater than 1000, so 20% discount is applied.
- 1200 × 0.8 = 960
- User is not a member.

Final Price = 960

#### Test 2

calculateDiscount(1200, "user", true)

- Price is valid.
- User is not admin.
- Price is greater than 1000, so 20% discount is applied.
- 1200 × 0.8 = 960
- User is a member, so an additional 5% discount is applied.
- 960 × 0.95 = 912

Final Price = 912

#### Test 3

calculateDiscount(600, "admin", true)

- Price is valid.
- User is admin, so 50% discount is applied.
- 600 × 0.5 = 300
- User is a member, so an additional 5% discount is applied.
- 300 × 0.95 = 285

Final Price = 285

#### Test 4

calculateDiscount(-50, "user", false)

- Price is less than or equal to 0.
- According to Rule 1, the function returns "Invalid Price".

Final Output = Invalid Price

#### Test 5

calculateDiscount("abc", "user", false)

- Price is not a number.
- According to Rule 1, the function returns "Invalid Price".

Final Output = Invalid Price

----

### What was the question?

This question checks the use of operators, conditions, validation, and applying multiple discount rules in the correct order.

### Why this answer?
The function:
- Validates the price.
- Applies admin discount if applicable.
- Applies price-based discount.
- Applies member discount.
- Ensures the minimum price is 1.
- Rounds the result to 2 decimal places.
This follows the exact order required in the question.

---

## B4  Identify the bugs caused by pass-by-reference and shallow copy — then fix each one correctly.

### Question Each code block below has a bug related to reference types. Write: (1) what the bug is, (2) the current wrong output, (3) the fixed code.

#### Bug 1: Cart duplication bug

```js
 const cart1 = { items: ['JS Book', 'React Book'], total: 150 };
 const cart2 = { ...cart1 };
 cart2.items.push('Node Book');
 console.log(cart1.items);  
 ```      
 ---

**0utput**  

![Screenshot](./outputs/b4-b.1.png)

---
**Reason**
 not correct way - here `shallow` copy used (A shallow copy creates a new object , but does not create copies, change in inner object affect both copies )

 ---

 #### Fix 1: Cart duplication Fix

USe `Deep copy` - A copy creates new object abd recursively copies all nested objects . Chnage in one doesn't effect original 

 ```js
const cart1 = {
    items : ['JS Book','React Book' ],
    total: 150
};
const cart2 = {
    ...cart1, 
    items:[...cart1.items]      // Use a separate copy of the items array.
};
cart2.items.push('Node Book');

console.log(cart1.items);
```
---
**Output:**

![Screenshot](./outputs/b4-f.1.png)

---
**Reason:**
Since we use deep copy so change in copy doesn't effect original 

---

#### Bug 2: Function mutating original 

**Reason:**JavaScript passes the object's reference by value.
Both variables point to the same object in memory.

```js

function applyTax(order) {
 order.total = order.total * 1.17;   // 17% tax
 return order;
}
const myOrder = { id: 1, total: 100 };
const taxedOrder = applyTax(myOrder);
console.log(myOrder.total);      // What prints? Should it change?
```
---
**Output:**

![Screenshot](./outputs/b4-b.2.png)

---
**Reason**
becz beacuse when objects are passed  as reference by value  changing in one effects original one .

---

 #### Fix 2: 

 Fix uses a `shallow copy` with spread opertaor to create a new object instead of modifying the original one. Since the object contains only primitive properties, a shallow copy is sufficient and deep copy is not required.

 ```js
 function applyTax(order){
    return{
        ...order,
        total: order.total*1.17
    };
}
const myOrder ={
    id : 1 ,
    total: 100
};
console.log(myOrder.total);

```
---
**Output:**

![Screenshot](./outputs/b4-f.2.png)

---
**Reason**
as we creaed a shallow copy so it creates a fist level copy and cretae s new object so change in one doesn't effect original.

---


### Bug 3: Config reset that doesn't work

**Reason** Reassigning the parameter does not affect the original object.
```js
const defaultConfig = 
{ theme: 'dark', 
lang: 'en', 
nested: { fontSize: 14 } 
};
function resetConfig(config) {
 config = { ...defaultConfig }; // intended to reset
 config.nested.fontSize = 14; // intended to reset nested
}
const appConfig = 
{ theme: 'light', 
lang: 'ur',
 nested: { fontSize: 20 } 
};
resetConfig(appConfig);
console.log(appConfig.theme); // 'light'?
console.log(appConfig.nested.fontSize); // 20 or 14?
```
---
**Output:** 

![Screenshot](./outputs/b4-b.3.png)

---
**Reason**
beacause Reassigning config inside the function does not change the original appConfig.

---

#### Fix 3:

```js
const defaultConfig = {
    theme: 'dark',
    lang: 'en',
    nested: { fontSize: 16 }
};

function resetConfig(config) {
    config.theme = defaultConfig.theme;
    config.lang = defaultConfig.lang;
    config.nested = { ...defaultConfig.nested };
}

const appConfig = {
    theme: 'light',
    lang: 'ur',
    nested: { fontSize: 20 }
};

resetConfig(appConfig);

console.log(appConfig.theme);           
console.log(appConfig.nested.fontSize); 
```

---
**Output:** 

![Screenshot](./outputs/b4-f.3.png)

---
**Reason**
Reassigning config creates a new local object and does not affect appConfig. To reset the original object, its properties must be updated directly. 

---
### What was the question?

This question checks understanding of reference types, shallow copies, object mutation, and how JavaScript stores objects in memory.

### Why this answer?

Objects and arrays are reference types.
A shallow copy only copies the first level, while nested arrays and objects still share references.
Because of shared references, modifying one object can unintentionally affect another object. Creating separate copies prevents these bugs.

---

### Easy Rule
```
✅ Object mein sirf numbers, strings, booleans hon → Shallow copy enough
❌ Object ke andar object ya array ho → Deep copy required
```
---

## B5 Build a pure function library — functions that never mutate inputs.

### Question Write 5 pure functions. Each must: (a) never modify its input, (b) always return a new value. Add a comment showing the test call and expected output.

## Pure Function:

A pure function is a function that does not modify its input data and always returns a new value. It produces the same output for the same input and has no side effects.

#### 1. addToCart(cart, item)
 cart = array of items, item = string
 Returns NEW array with item added — original cart unchanged

#### Solution

```js
function addToCart(cart , item){
    return[
        ...cart , item
    ];
}
//test
const cart = ["book", "pencil"];
const newCart = addToCart(cart, "Note Book");

console.log("Original cart:" ,cart);
console.log("New Cart:", newCart);
```
---
**Output**
![Screenshot](./outputs/b5.1.png)

---

**Reason**
Uses the spread operator (...) to create a new array.
The original cart remains unchanged.

---

#### 2. updateUserAge(user, newAge)
 user = object, newAge = number
 Returns NEW user object with updated age — original unchanged

#### Solution

```js
function updateUserAge(user, newAge) {
    return {
        ...user,
        age: newAge
    };
}

// Test Call
const user = { name: "Ali", age: 20 };
const updatedUser = updateUserAge(user, 25);

console.log("Original User:", user);
console.log("Updated User:", updatedUser);
```
---
**Output**
![Screenshot](./outputs/b5.2.png)

---

**Reason**
Creates a new object using the spread operator.
The original user object is not modified.

---

#### 3. incrementScore(scores, playerName)
 scores = { playerName: number, ... }
 Returns NEW scores object with playerName's score incremented by 1

#### Solution

```js
function incrementScore(scores, playerName) {
    return {
        ...scores,
        [playerName]: scores[playerName] + 1
    };
}

// Test Call
const scores = {
    Ali: 5,
    Ahmed: 3
};

const newScores = incrementScore(scores, "Ali");

console.log("Original Scores:", scores);
console.log("New Scores:", newScores);
```
---

**Output**

![Screenshot](./outputs/b5.3.png)

---

**Reason**
 Returns a new object with the updated score.
 The original scores object remains unchanged.

---

#### 4. reverseString(str)
 Returns reversed string without modifying original
 (Strings are immutable — show why this is already 'safe')

#### Solution

```js
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Test Call
const text = "hello";
const reversedText = reverseString(text);

console.log("Original String:", text);
console.log("Reversed String:", reversedText);
```
---

**Output**

![Screenshot](./outputs/b5.4.png)

---

**Reason**
 Strings are immutable in JavaScript.
 This function returns a new reversed string and never changes the original.

---

#### 5. removeItem(arr, index)
 Returns NEW array with item at given index removed
 Original array must be untouched — verify with console.log

#### Solution

```js
function removeItem(arr, index) {
    return arr.filter((item, i) => i !== index);
}

// Test Call
const fruits = ["Apple", "Banana", "Orange"];
const newFruits = removeItem(fruits, 1);

console.log("Original Array:", fruits);
console.log("New Array:", newFruits);

```
---

**Output**

![Screenshot](./outputs/b5.5.png)

---

**Reason**
 filter() creates a new array.
 The original array remains unchanged.

---
### What was the question?

This question checks understanding of pure functions and immutability.
Each function must return a new value without modifying the original input.
### Why this answer?

The functions use:
- Spread operator (...)
- filter()
- String methods
to create new values instead of modifying existing data.
This keeps the original arrays, objects, and strings unchanged, which is the main principle of pure functions.

---
