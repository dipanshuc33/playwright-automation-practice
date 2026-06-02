/*1. Student Information Organizer
Requirements:
● Create an object st udent with keys: name, age, course, marks.
● Add a method getDetails() that returns a string like:
"Piyush (25) is enrolled in JavaScript and scored 90 marks."
● Add a new key grade based on marks:
○ marks ≥ 90 → 'A'
○ marks ≥ 75 → 'B'
○ marks ≥ 60 → 'C'
○ else 'Fail'

Add another method updateMarks(newMarks) that updates both marks and
grade.*/

const student = {
  name: "Piyush",
  age: 25,
  course: "JavaScript",
  marks: 0,
  getDetails() {
    return `${this.name} ${this.age} is enrolled in ${this.course} and scored ${this.marks} marks.`
  }
}
  
if (student.marks >= 90) {
  student.grade = "A";
} else if (student.marks >= 75) {
  student.grade = "B";
} else if (student.marks >= 60) {
  student.grade = "C";
} else {
  student.grade = "Fail";
}

console.log(student.getDetails());
console.log("Grade:", student.grade);

/*2. Employee Salary Calculator
Requirements:
const employee = {
name: "Amit",
salary: 50000,
bonus: {
performance: 5000,
festival: 3000
},
calculateTotalSalary: function() {
// your code here
}
};
● Implement calculateTotalSalary() to return total earnings.
● Add a property taxRate (e.g., 10%) and a method getNetSalary() that
returns salary after tax deduction.
Expected Output:*/

const employee = {
name: "Amit",
salary: 50000,
bonus: {
performance: 5000,
festival: 3000
},
calculateTotalSalary(){
return `${employee.name} totalearning is ${(employee.salary +employee.bonus.performance +employee.bonus.festival)}`
},
getNetSalary() {
return (employee.salary +employee.bonus.performance +employee.bonus.festival)-(((employee.salary +employee.bonus.performance +employee.bonus.festival)*10)/100)
}
};
console.log(employee.getNetSalary())
console.log(employee.calculateTotalSalary())


/*3. Shopping Cart
Requirements:
Create an object cart with a key items (array of objects), each having:
{ name: 'Book', price: 200, quantity: 2 }
● Add methods:
○ getTotalItems() → total number of items
○ getTotalPrice() → sum of price × quantity
○ addItem(name, price, quantity)
○ removeItem(name)

Example Output:*/

const cart = {
  items: [
    { name: "Book", price: 200, quantity: 2 },
    { name: "Pen", price: 20, quantity: 5 }
  ],
 
  getTotalItems() {
    let total = 0;
    for (let item of this.items) {
      total += item.quantity;
    }
    return total 
},
  getTotalPrice(){
     let total = 0;
    for (let item of this.items) {
      total += item.price * item.quantity
    }
    return total
  },

  addItem(name, price, quantity) {
    this.items.push({ name, price, quantity });
  },

  
  removeItem(name) {
    this.items = this.items.filter(item => item.name !== name);
  }
}

/*4. Convert Array to Object
Task:
You are given:
const fruits = ['apple', 'banana', 'mango'];
const prices = [100, 60, 120];
Create a function combineToObject(keys, values) that returns:
{ apple: 100, banana: 60, mango: 120 }

If arrays are unequal in length, show a warning message like "Arrays are not
equal!"*/


function combineToObject(keys, values) {
  if (keys.length !== values.length) {
    console.log("Arrays are not equal!");
    return null; 
  }

  const result = {};

  for (let i = 0; i < keys.length; i++) {
    result[keys[i]] = values[i];
  }

  return result;
}

const fruits = ['apple', 'banana', 'mango'];
const prices = [100, 60, 120];

const output = combineToObject(fruits, prices);
console.log(output);

/*5. Count API Response Keys
Goal: Work with nested API-like objects.
Task:
You are given a fake API response:
const response = {
user: { id: 1, name: 'Piyush', country: 'India' },
posts: [
{ title: 'Learning JS', likes: 50 },
{ title: 'Playwright Tips', likes: 30 }
]
};

Create a function analyzeResponse(response) that prints:*/

/*6. Object Cloning Practice
Task:
const car = { brand: 'Toyota', model: 'Innova', year: 2020 };
● Create a new object carCopy so that modifying it does not affect the
original.
● Add a property owner: 'Rahul' only to the copy.
● Verify that changes in carCopy don’t reflect in car.
Expected Output:*/

/*7. Find Object with Highest Value
Task:
You have:
const testers = [
{ name: 'Aman', bugsFound: 23 },
{ name: 'Riya', bugsFound: 34 },
{ name: 'John', bugsFound: 19 }
];
Write a function findTopTester(testers) that returns:

Handle the case where two testers have equal bugs.*/
/*8. Group Users by Country
Input:
const users = [
{ name: 'Raj', country: 'India' },
{ name: 'Sam', country: 'USA' },
{ name: 'Aman', country: 'India' },
{ name: 'John', country: 'USA' }
];
Output:*/

/*9. Test Summary Object
Goal: Build logic similar to test reports.
Input:
const results = [
{ test: 'Login', status: 'Passed' },
{ test: 'Search', status: 'Failed' },
{ test: 'Cart', status: 'Passed' }
];
Output:*/

/*10. Temperature Converter Object
Task:
Create an object temperatureConverter with:
● Method toCelsius(fahrenheit)
● Method toFahrenheit(celsius)
Example:
temperatureConverter.toCelsius(100); // 37.77
temperatureConverter.toFahrenheit(0); // 32
11. Create an object formValidator that takes a form object like:
{
username: 'piyush',
password: '',
email: 'abc@gmail.com'

}
And validates:
● username not empty
● password not empty
● email includes @
Return an array of missing or invalid fields:
["password"]*/
