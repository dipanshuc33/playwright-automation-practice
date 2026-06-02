/*Assignment 1: Print a Simple Receipt
You're at a billing counter. The prices of the items purchased are in an array:

let prices = [250, 99, 499, 1200, 75];

Tasks:
- Use a loop to print each item's price.
- Calculate the total amount.
- Print the total at the end.*/

let prices = [250, 99, 499, 1200, 75];

let total = 0;

// Print each item's price
for (let i = 0; i < prices.length; i++) {
    console.log("Item " + (i + 1) + ": ₹" + prices[i]);
    total += prices[i];   // Add price to total
}

// Print total amount
console.log("Total Amount: ₹" + total);





/*Assignment 2: Count Vowels in a Name
You are building a form validation feature.

Task:
- Use a predefined name.
- Count and print the number of vowels in the name using a loop.
Example:
let name = "Aman Verma";*/

let name = "Aman Verma"
let Vowels = ["a","e","i","o","u","A","E","I","O","U"];
let namearray = name.split("")
let num = 0
console.log(namearray)

for (i = 0; i<namearray.length; i++){
if  (Vowels.includes(namearray[i])) {
    num ++ 
}
}

console.log(num)
  
/*Assignment 3: Reverse a String
Given a string:
let original = "JavaScript";

Task:
- Use a loop to reverse the string and print: tpircSavaJ*/

let original = "JavaScript"
let reversed = ""

for (let i = original.length-1; i>=0; i-- ){
    reversed += original[i]

}
console.log(reversed)



/*Assignment 4: Find the Highest Score
You are given scores of 5 players in an array:
let scores = [67, 89, 45, 99, 76];

Task:
- Find the highest score using a loop.
- Print: "Highest score is 99"*/


let scores = [67, 99, 45, 89, 76];

let highest = scores[0];   // assume first score is highest

for (let i = 1; i < scores.length; i++) {
    if (scores[i] > highest) {
        highest = scores[i];
    }
}

console.log("Highest score is " + highest);



/*Assignment 5: Print a Triangle Pattern
Write a loop that prints the following star pattern:

*
**
***
****
*****

Hint: Use a nested loop or a single loop with .repeat().*/

for (let i = 1; i <= 6; i++) {
    console.log("*".repeat(i));
}

for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}

for (let i = 5; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}

/*Assignment 6: Even & Odd Numbers
From numbers 1 to 20:
- Use a loop to print whether the number is even or odd.

Example output:
1 is odd
2 is even
3 is odd...*/

for(let i=1; i<=20; i++){
 if (i%2==0){
    console.log(`${i} is even`)
 }
 else{
    console.log(i + " is odd")
 }
}