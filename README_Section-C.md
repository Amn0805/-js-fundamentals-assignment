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
![Screenshot](./outputs/c1.b.png)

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
![Screenshot](./outputs/c1.png)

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














----

## C3 Student Grade Management System — Report Generator

### Background:
You are building a grade management system for this bootcamp. You receive a list of student objects and need to generate a complete report. This problem intentionally combines every concept from the assignment.