# Section C — Scenario-Based Problem Solving


## C1 E-Commerce Product Manager — Shopping Cart System

### Background:
Background: You are building a shopping cart for an e-commerce site. A junior developer wrote the code below and shipped it to production. Customers are complaining that when they view their cart in two browser tabs, changes in one tab appear in the other. Find the bugs, explain them, and fix them.

```js
// Junior developer's code (DO NOT MODIFY THIS — analyse it)
var cartA = {
     owner: 'Asad',
      items: [{ name: 'Laptop', price: 150000 }], 
      total: 150000 
};


var cartB = cartA;                  //Bug   // 'copy' for Tab 2.  not create a copy both point to the same object change in one effect other 

// Tab 2 user adds an item

//Bug
 // modifiy the shared item array
// cartA is also modified
cartB.items.push({ name: 'Mouse', price: 2500 });               

cartB.total = cartB.total + 2500;

console.log('Tab 1 cart items:', cartA.items.length);         // 2    
// Both variables point to the same object.
// Adding an item through cartB also affects cartA.

console.log('Tab 1 total:', cartA.total);                 // 152500
// cartA and cartB share the same object.
// Updating cartB.total also updates cartA.total.


// A function to apply a promo code
function applyPromo(cart, discount) {

//Bug
// Mutates the original cart object.
 cart.total = cart.total - discount;                

 //Bug
 // Adds a new property to the original cart.
 cart.promoApplied = true;                            
 
 return cart;
}
const originalCart = { owner: 'Sara', items: ['Book'], total: 500 };
const discountedCart = applyPromo(originalCart, 50);
console.log('Original total:', originalCart.total);         // 450
```
----
### Output

```html
<p style :align="center">
  <img src="./outputs/c1.b.png" width="700">
</p>
```

---


## Fixed version
```js
// Use const because values are not reassigned

const cartA ={
  owner : 'Asad',
  items: [
    {
     name: 'Laptop',
     price : 150000
    }
  ],
  total : 150000
};

//Deep Copy
//Creates a completely independent cart

const cartB ={ 
    ...cartA,              // spread operator creates new first-level copy

    items: cartA.items.map(item => ({         //map()+spread creates new copies of object inside the items array
        ...item
    }))
};


// Modify Tab 2 cart

cartB.items.push({
    name:'Mouse',
    price : 2500
});

cartB.total += 2500;

console.log("Fixed Cart A Items:" , cartA.items.length);
console.log("Fixed Cart A total:" , cartA.total);

console.log("Fixed Cart B total:" , cartB.total);
console.log("Fixed Cart B Items:" , cartB.items.length);


// Fixed applyPromo()

function applyPromo(cart, discount){
    return{
        ...cart,             // copy     

        total: cart.total - discount,      // create a new total after discount

        promoAppled : true
    };
}

// Test

const originalCart ={
    owner : "Sara",
    items: ["Book"],
    total : 500
};


// Store the returned new object in another variable.
const discountedCart = applyPromo(originalCart, 50);

console.log(originalCart.total);
console.log(discountedCart.total);

// AddItem function
// pure function
// does not modify original
// returns a new object

function AddItem(cart, item){
    return {
        ...cart,           //copy 
        items:[
            ...cart.items,            //create new items array
            item
        ],
        total : cart.total + item.price
    };
}

// Proof 

const cart ={
    owner : "Ali",
    items : [],
    total : 0
};

console.log("Before:");
console.log(cart);

const updatedCart = AddItem(
    cart,
    {
        name: "Keyboard",
        price : 5000
    }
);

console.log("originalCart:");
console.log(cart);

console.log("Updated Cart:");
console.log(updatedCart);

```
---

### Output

```html
<p style :align="center">
  <img src="./outputs/c1.png" width="700">
</p>
```


---


## Question:
This scenario tests understanding of:

1. Reference Types
2. Deep Copy
3. Object Mutation
4. Pure Functions
5. Pass-by-Value vs Reference-by-Value

## Why this answer?

- cartB = cartA shares the same object reference.
- Changes in cartB affect cartA.
- A deep copy creates an independent object.
- applyPromo should return a new object instead of mutating the original.
- addItem is implemented as a pure function to keep the original cart unchanged.

----

## C2 User Registration System — Validation Engine

### Background:
You are building the backend validation for a user registration form. The form sends data to your JavaScript function. The input data is messy — it may come in wrong types, be missing, or have unexpected values. Your job is to build a robust validateUser function that handles all edge cases.

 #### Build the function validateUser(data) where data is:
-  { name, email, age, password, role }
-  VALIDATION RULES:
-  name → must be a non-empty string
-  email → must be a string containing '@' and '.'
-  age → must be a number (or coercible to number), between 13 and 120
-  password→ must be a string, minimum 8 characters
-  role → if provided must be 'admin', 'editor', or 'user'
-  if NOT provided, default to 'user'
-  RETURN VALUE:
-  If valid → { valid: true, user: { ...cleaned data, role: assigned role } }
-  If invalid→ { valid: false, errors: ['error message 1', 'error message 2', ...] }
-  Test cases you MUST run:
-  validateUser({ name: 'Ali', email: 'ali@test.com', age: '25', password: 'pass1234' })
-  validateUser({ name: '', email: 'notanemail', age: 10, password: 'abc' })
-  validateUser({ name: 'Sara',email: 'sara@x.io', age: 30, password: 'secure99', role: 'admin' })
-  validateUser({ name: 'X', email: 'x@x.com', age: '17abc', password: 'hello123' })

---

```js
//function

function validateUser(data){

    //store all validation errors
    const errors =[];
    

// Name Validation - Name must be a string not empty

if(
    typeof data.name !== "string" || data.name.trim() === ""
){
    errors.push("Name must be a non-empty string");
}


//Email Validation - must be a string and contain @ and .

if(
    typeof data.email !== "string" ||
    !data.email.includes("@") ||
    !data.email.includes(".")
){
    errors.push("Invalid email format");
}

// Age Validation - must be a number (or coercible to number), between 13 and 120

const ageNumber = Number(data.age);

if(
    isNaN(ageNumber) || ageNumber <13 || ageNumber >120
){
    errors.push("Age must be a valid number between 13 and 120");
}

// Password Validation - must be a string, minimum 8 characters

if(
    typeof data.password !== "string"  || data.password.length < 8
){
    errors.push("Password must be atleast 8 characters long");
}

//Role Validation - if provided must be 'admin', 'editor', or 'user'
// if NOT provided, default to 'user'

const role = data.role ?? "user";

const validRoles =[
    "admin",
    "editor",
    "user"
];

if(!validRoles.includes(role)){
    errors.push("Role must be admin, user or editor");
}

// return invalid results

if(errors.length > 0){
    return {
        valid : false,
        errors : errors
    };
}

// return valid results

return{
    valid : true,
    user : {
        name : data.name.trim(),
        email : data.email,
        age : ageNumber,
        password : data.password,
        role : role
    }
};

}
```
---
### Testing

```js
console.log(validateUser({ name: 'Ali', email: 'ali@test.com', age: '25', password: 'pass1234' }));
```
---

```html
<p style :align="center">
  <img src="./outputs/c2-1.png" width="700">
</p>
```


---

```js
console.log(validateUser({ name: '', email: 'notanemail', age: 10, password: 'abc' }));

```
```html
<p style :align="center">
  <img src="./outputs/c2-2.png" width="700">
</p>
```

---

```js
console.log(validateUser({ name: 'Sara',email: 'sara@x.io', age: 30, password: 'secure99', role: 'admin' }));
```
```html
<p style :align="center">
  <img src="./outputs/c2-3.png" width="700">
</p>
```

---


```js
console.log(validateUser({ name: 'X', email: 'x@x.com', age: '17abc', password: 'hello123' }));
```
---

```html
<p style :align="center">
  <img src="./outputs/c2-4.png" width="700">
</p>
```

---

## What was the question?

This question checks data validation, type checking, type coercion, logical operators, and pure functions by validating user registration data and handling invalid inputs.

## Why this answer?

The solution validates each field separately, collects all errors in an array, converts age using Number(), checks invalid values using isNaN(), assigns a default role using ??, and returns a new object without modifying the original data.

----

## C3 Student Grade Management System — Report Generator

### Background:
You are building a grade management system for this bootcamp. You receive a list of student objects and need to generate a complete report. This problem intentionally combines every concept from the assignment.

 Given this data (do NOT modify):
 ```js
const students = [
 { name: 'Asad', scores: [85, 90, 78, 92], present: true },
 { name: 'Sara', scores: [70, 65, '80', 75], present: true },
 { name: 'Ali', scores: [55, 60, 50, null], present: false },
 { name: 'Fatima',scores: [95, 98, 100, 92], present: true },
 { name: 'Umar', scores: [], present: true },
];
```
---

 #### Build the following functions:
 1. getAverage(scores)
 - scores may contain strings (coerce them) or nulls (skip them)
 - if no valid scores, return 0
 - return average rounded to 1 decimal place
 2. getGrade(average)
 90-100 → 'A+' 80-89 → 'A' 70-79 → 'B'
 60-69 → 'C' 50-59 → 'D' below 50 → 'F'
 3. generateReport(students)
 - Returns a NEW array of report objects (do NOT mutate students)
 - Each report object: { name, average, grade, status, passed }
 - status: 'present' or 'absent'
 - passed: true if average >= 60 AND present is true, else false
 4. getSummary(report)
 - Returns { total, passed, failed, topStudent: name, classAverage }
 - topStudent = name of student with highest average
 - classAverage = average of all student averages, rounded to 1 decimal

---

```js
GetAverage(scores) -  scores may contain strings (coerce them) or nulls (skip them)
// - if no valid scores, return 0
// - return average rounded to 1 decimal place

function getAverage(scores){
    let total = 0;
    let count = 0;


    for ( const score of scores){
    if(score === null){        //skip null values 
        continue
    }
    const num =Number(score);

    if(isNaN(num)){
        continue;
    }
    total +=num;
    count++ 
}
 if (count === 0){
    return 0;
 }
return Number((total/count).toFixed(1));
}

// 2. getGrade(average) - convert average into grades

function getGrade(average){
    if(average >= 90) return "A+";
    if(average >= 80) return "A";
    if(average >= 70) return "B";
    if(average >= 60) return "C";
    if(average >= 50) return "D";
return "F";
}

// 3.generateReport(students) - 
// // - Returns a NEW array of report objects (do NOT mutate students)
// - Each report object: { name, average, grade, status, passed }
// - status: 'present' or 'absent'
// - passed: true if average >= 60 AND present is true, else false


function generateReport(students){

    return students.map(student =>{
        const average = getAverage(student.scores);
        return {
            name : student.name,
            average : average,
            grade : getGrade(average),
            status : student.present
            ? "present" : "absent",
            passed : average >= 60 && student.present
        };
    });
}

// 4. getSummary(report)
// - Returns { total, passed, failed, topStudent: name, classAverage }
// - topStudent = name of student with highest average
// - classAverage = average of all student averages, rounded to 1 decimal

function getSummary(report){

    const total = report.length;

    const passed = report.filter(
        student => student.passed
    ).length;

    const failed = total - passed;

    // find top student

    let topStudent = report[0].name;

    let highestAverage = report[0].average;

    for(const student of report){
        if(student.average > highestAverage){
            highestAverage = student.average;
            topStudent = student.name;
        }
    }
   
//calculate class average

let  totalAverage = 0;
for(const student of report){
    totalAverage += student.average;
}
const classAverage = Number( (totalAverage / total) .toFixed(1) ); 
return { 
    total,
    passed,
    failed, 
    topStudent, 
    classAverage };
}
```

---

### Testing

```js
// Generate Report
const report = generateReport(students);

// Display Report
console.log("===== REPORT =====");
console.log(report);
```
----

```html
<p style :align="center">
  <img src="./outputs/c3.1.png" width="700">
</p>
```

----

```js
// Display Summary
console.log("\n===== SUMMARY =====");
console.log(getSummary(report));
```

---

```html
<p style :align="center">
  <img src="./outputs/c3.2.png" width="700">
</p>
```

---

```js
//prrof original array is unchanged

console.log(students);
```

---

```html
<p style :align="center">
  <img src="./outputs/c3.3.png" width="700">
</p>
```

---
## Question:
This problem combines:
1. Arrays
2. Objects
3. Functions
4. Type Coercion
5. Pure Functions
6. Report Generation
7. Summary Calculations

---

## Why this answer?

- Number() converts string scores.
- null values are skipped.
- Empty score arrays return 0.
- getAverage() and getGrade() are pure functions.
- generateReport() creates a NEW array using map().
- Original students array remains unchanged.
- getSummary() calculates class statistics.
