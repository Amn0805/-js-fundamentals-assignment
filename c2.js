// C2 User Registration System — Validation Engine

//  Background:
// You are building the backend validation for a user registration form. The form sends data to your JavaScript function. The input data is messy — it may come in wrong types, be missing, or have unexpected values. Your job is to build a robust validateUser function that handles all edge cases.

// Build the function validateUser(data) where data is:
// { name, email, age, password, role }
// VALIDATION RULES:
// name → must be a non-empty string
// email → must be a string containing '@' and '.'
// age → must be a number (or coercible to number), between 13 and 120
// password→ must be a string, minimum 8 characters
// role → if provided must be 'admin', 'editor', or 'user'
// if NOT provided, default to 'user'
// RETURN VALUE:
// If valid → { valid: true, user: { ...cleaned data, role: assigned role } }
// If invalid→ { valid: false, errors: ['error message 1', 'error message 2', ...] }
// Test cases you MUST run:
// validateUser({ name: 'Ali', email: 'ali@test.com', age: '25', password: 'pass1234' })
// validateUser({ name: '', email: 'notanemail', age: 10, password: 'abc' })
// validateUser({ name: 'Sara',email: 'sara@x.io', age: 30, password: 'secure99', role: 'admin' })
// validateUser({ name: 'X', email: 'x@x.com', age: '17abc', password: 'hello123' })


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

// Testing

console.log(validateUser({ name: 'Ali', email: 'ali@test.com', age: '25', password: 'pass1234' }));

console.log(validateUser({ name: '', email: 'notanemail', age: 10, password: 'abc' }));

console.log(validateUser({ name: 'Sara',email: 'sara@x.io', age: 30, password: 'secure99', role: 'admin' }));

console.log(validateUser({ name: 'X', email: 'x@x.com', age: '17abc', password: 'hello123' }));

