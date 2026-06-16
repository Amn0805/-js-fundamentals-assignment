// Predict the output AND explain why — then fix all the bugs.

// Part 1 : Predict and explain

// console.log(a);       // undefined : Because JavaScript already knows that `a` exists due to hoisting and initializes it with `undefined`.

// console.log(b);   // reference error: let is hoisted but it is in temporal dead zone(TDZ) - js knows that varibale exist but does not allow access until the decleartion/initialization reached. 

// console.log(c);   // reference error: same reason as let 

// var a = 10;
// let b = 20;
// const c = 30;

// // Part 2: Predict

// var a = 99;      // re-declaring var allowed there is no error 

// let b = 88;      // re-declaring let not allowed in the same scope - syntax error 'b' has been declared  

// const c = 77;    // re-declaring const not allowed in the same scope - syntax error 'b' has been declared 

// // Part 3 

// const user = { name: 'Asad' };     // Object creation
// user.name = 'Ali'; //  allowed beacuse object properties modified here
// user = {}; // not allowed - TypeError- Reassignment to const varibale 

// Corrected Version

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

