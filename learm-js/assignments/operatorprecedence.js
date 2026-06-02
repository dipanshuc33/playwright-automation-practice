/*Bill Splitter with Operator Precedence
Imagine you went out for lunch with your 3 friends. The total bill was ₹2,000. You
also tipped 10% of the bill.
Tasks:
1. Calculate how much each person should pay including the tip.
2. What happens if the tip is calculated after splitting the bill?
3. Use variables to make the expression more readable.
4. Write the formula in one line and another version using parentheses to
clearly control the order.
Starter Code:
let totalBill = 2000;
let numberOfPeople = 4;
let tipPercent = 10;
// Your expressions here

Next question:
What is the difference between these two expressions?
let share1 = totalBill + totalBill * tipPercent / 100 / numberOfPeople;
let share2 = (totalBill + (totalBill * tipPercent / 100)) / numberOfPeople;
Explain in comments which one gives the correct answer and why.*/

let totalBill = 2000;
let numberOfPeople = 4;
let tipPercent = 10; 

eachPersonpay=(totalBill +(totalBill *tipPercent/100))/numberOfPeople 
console.log(eachPersonpay)

eachPersonpay1 = (totalBill/numberOfPeople) + ((totalBill*tipPercent)/(numberOfPeople*100))
console.log(eachPersonpay1)

let share1 = totalBill + totalBill * tipPercent / 100 / numberOfPeople;// wrong approach
console.log(share1)
let share2 = (totalBill + (totalBill * tipPercent / 100)) / numberOfPeople;// bodmass (bracket executes first)
console.log(share2)

