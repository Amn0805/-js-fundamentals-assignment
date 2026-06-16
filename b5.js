// Build a pure function library — functions that never mutate inputs.

// 1. addToCart(cart, item)
// cart = array of items, item = string
// Returns NEW array with item added — original cart unchanged

// Reason:
// Uses the spread operator (...) to create a new array.
// The original cart remains unchanged.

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


// 2. updateUserAge(user, newAge)
// user = object, newAge = number
// Returns NEW user object with updated age — original unchanged

// Reason:
// Creates a new object using the spread operator.
// The original user object is not modified.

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

// 3. incrementScore(scores, playerName)
// scores = { playerName: number, ... }
// Returns NEW scores object with playerName's score incremented by 1

// Reason:
// Returns a new object with the updated score.
// The original scores object remains unchanged.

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

// 4. reverseString(str)
// Returns reversed string without modifying original
// (Strings are immutable — show why this is already 'safe')

// Reason:
// Strings are immutable in JavaScript.
// This function returns a new reversed string and never changes the original.

function reverseString(str) {
    return str.split("").reverse().join("");
}

// Test Call
const text = "hello";
const reversedText = reverseString(text);

console.log("Original String:", text);
console.log("Reversed String:", reversedText);

// 5. removeItem(arr, index)
// Returns NEW array with item at given index removed
// Original array must be untouched — verify with console.log

// Reason:
// filter() creates a new array.
// The original array remains unchanged.

function removeItem(arr, index) {
    return arr.filter((item, i) => i !== index);
}

// Test Call
const fruits = ["Apple", "Banana", "Orange"];
const newFruits = removeItem(fruits, 1);

console.log("Original Array:", fruits);
console.log("New Array:", newFruits);

