/*Assignment 1: Driving Eligibility Checker
Create variables for age and hasLicense.
- If age is 18 or more and hasLicense is true, print: "You can drive"
- Else, print: "You cannot drive"
- Then, use a ternary operator to do the same check in a single line.

Example:
let age = 20;
let hasLicense = true;*/

let age = 20;
let hasLicense = true
if(age>=18 && hasLicense === true){
    console.log("you can drive")
}
else {
    console.log("you cannot drive")
}



/*Assignment 2: Mystery Value Checker
Use the following variables:
let a = 0;
let b = "0";
let c = false;
let d = null;
let e = undefined;
let f = NaN;

- Compare and print results:
a == b and a === b
a == c and a === c
d == e and d === e
f == f
- Use typeof to print the type of each variable

- Use if-else to check if each variable is truthy or falsy and print:
"a is truthy" or "a is falsy", and so on*/

let a = 0;
let b = "0";
let c = false;
let d = null;
let e = undefined;
let f = NaN; 

console.log(a == b) 
console.log(a === b)
console.log(a == c) 
console.log (a === c)
console.log(d == e) 
console.log(d === e)
console.log(f == f)

console.log(typeof a)
console.log(typeof b)
console.log(typeof c)
console.log(typeof d)
console.log(typeof e)
console.log(typeof f)


if(a=== true){
    console.log("a is truthy")
}else {
    console.log("a is falsy")
}
if(b=== true){
    console.log("b is truthy")
}else {
    console.log("b is falsy")
}
if(c=== true){
    console.log("c is truthy")
}else {
    console.log("c is falsy")
}
if(d=== true){
    console.log("d is truthy")
}else {
    console.log("d is falsy")
}if(e=== true){
    console.log("e is truthy")
}else {
    console.log("e is falsy")
}
if(f=== true){
    console.log("f is truthy")
}else {
    console.log("f is falsy")
}


a == c && a === c
d == e && d === e
f == f

/*Assignment 3: Login Simulation
Simulate a login system with the following variables:
let username = "admin";
let password = "12345";

- If either username or password is empty, print: "Fields cannot be empty"
- If both match the expected values, print: "Login successful"
- Else, print: "Invalid credentials"
- Use ! and || operators properly
- Use ternary operator to print: "Welcome" or "Access Denied" based on a boolean variable
isAuthenticated*/

let username = "admin";
let password = "12345" ;

if(username === "admin" || password === "12345"){
    console.log("login successfull")
}
else if(!username && !password ) {
console.log("fields cannot be empty")
} 
else {
console.log("invalid credentials")
}

