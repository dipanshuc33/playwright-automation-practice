/*Assignment 1: Password Strength Checker
Create a script that takes a string variable called password and:
- Trims any leading or trailing spaces
- Checks if the password length is at least 8 characters
- Ensures the password does not contain the word "password"
- If all conditions are met, print: "Password accepted"
- Otherwise, print: "Weak password"*/

let password ="plazz1234  "
password = password.trim()
let len = password.length 

if (len > 7 && password !== "password"){
    console.log("password accepted")
} else {
    console.log("weak password")
}


/*Assignment 2: BMI Comparison with Random Factor
Use the BMI formula: BMI = weight / height ** 2.
- Generate random weights and heights for two people using Math.random()
- Use Math.round() or toFixed() to round values
- Print the result using template literals. Example:
"Rahul's BMI is 23.45 and Aman's BMI is 25.67. Aman has a higher BMI."*/



let aweight=Math.round(Math.random() *10 +100)
console.log(aweight)
let aHeight = Math.round(Math.random() *100 +100)
console.log(aHeight)

let aBMI = aweight / aHeight ** 2 

let rweight=Math.round(Math.random() *10 +100)

let rHeight = Math.round(Math.random() *100 +100)

let rBMI = aweight / aHeight ** 2

if (rBMI>aBMI){
    console.log(`Rahul's bmi is ${rBMI} is greater than aman's BMI which is  ${rBMI}`)
}
else {
console.log(`Aman's bmi is ${aBMI} is greater than Rahul's BMI which is  ${aBMI}`)
}

/*Assignment 3: String Method Master
Given a messy sentence:
let sentence = " Javascript is Awesome! javascript is Fun. ";
- Trim the sentence
- Replace "Awesome" with "powerful"
- Replace the second "javascript" with "JS"
- Find the index of the word "Fun"
- Slice out the word "powerful"
- Output the final string using template literals*/ 

let sentence = " Javascript is Awesome! javascript is Fun. ".trim()
 sentence = sentence.replace("Awesome","powerful")
 sentence = (sentence.replace("javascript","JS"))
console.log(sentence.indexOf("Fun"))
console.log(sentence.slice(14,22))
console.log(`${sentence}`)


/*Assignment 4: Variable Rules Quiz

Create and test 5 variable declarations:
let _validName = "ok";
let $alsoValid = "yes";
let 3invalid = "no"; // should error
let new = "bad"; // keyword
let fullName = "John Doe";
- Predict which ones will throw errors and why
- Comment out the invalid ones to run the code
- Use typeof on the valid*/

let _validName = "ok";
let $alsoValid = "yes";
//let 3invalid = "no"; // should error
//let new = "bad"; // keyword
let fullName = "John Doe";

console.log(typeof(_validName))
console.log(typeof($alsoValid))
console.log(typeof(fullName))
