/*Assignment 1: Grocery Basket Manager
You have a basket of groceries:
let basket = ["Apples" ,"Bananas", "Tomatoes"];
Tasks:
1. Add "Milk" to the end of the basket.
2. Add "Bread" to the beginning.
3. Remove the last item from the basket.
4. Remove the first item from the basket.
5. Check what the basket looks like after each step using console.log().*/

let basket = ["Apples" ,"Bananas", "Tomatoes"];
basket.push("milk")
basket.unshift("bread")
basket.pop(basket.length-1)
basket.shift(basket.length[0])
console.log(basket)

/*Assignment 2: Travel Plans with Friends
You and your friends are planning a trip:
let friends = ["Rahul", "Aman", "Priya", "Sneha"];
Tasks:
1. Use join() to create a string like:
"Rahul, Aman, Priya, Sneha are going on a trip!"
2. Use slice() to create a new array of just the first two friends.
3. Sort the original array alphabetically.
4. Print both the original and the sliced arrays.*/

let friends = ["Rahul", "Aman", "Priya", "Sneha"];
let message = friends.join(", ")  + " are going for trip"
console.log(message)
console.log(friends.slice(0,2))
console.log(friends.sort())





/*Assignment 3: Playlist Organizer
You’re organizing your favorite songs:
const playlist = ["Believer", "Shape of You", "Blinding Lights"];
Tasks:
1. Add two more songs to the playlist.
2. Remove the last song.
3. Print the playlist using console.log() after each step.
4. Try to reassign the playlist using playlist = []. What error do you get?5. Explain
in comments why modifying the array works but reassigning
Doesn’t.*/
const playlist = ["Believer", "Shape of You", "Blinding Lights"];


/*Assignment 4: Seating Chart for a Classroom
Create a 2D array to represent classroom seating:
const seatingChart = [
["Aman", "Priya"],
["Rahul", "Sneha"],
["Mira", "Kunal"]
];
Tasks:
1. Access the name "Sneha" using array indexing.
2. Replace "Mira" with "Aarti".
3. Add a new row: ["Neha", "Pooja"]
4. Print the updated seating chart.*/
const seatingChart = [
["Aman", "Priya"],
["Rahul", "Sneha"],
["Mira", "Kunal"]
]

console.log(seatingChart[seatingChart.length-2][1])   // "Sneha"
seatingChart[2][0] = "Arti"
console.log(seatingChart)
seatingChart[3] = ["Neha", "Pooja"]
console.log(seatingChart) 



//Que - How do you remove an element from an array at a specific index?

/*Que - What is the output of this code
const clothes = ['jacket', 't-shirt'];
clothes.length = 0;
console.log(clothes[0])*/

const clothes = ['jacket', 't-shirt'];
clothes.length = 0;
console.log(clothes[0])


/*Que - What is the output of the following code?
const arrayOfOddNumbers = [1, 3, 5];
arrayOfOddNumbers[100] = 199;
console.log(arrayOfOddNumbers.length);*/

const arrayOfOddNumbers = [1, 3, 5];
arrayOfOddNumbers[100] = 199;
console.log(arrayOfOddNumbers.length)

/*Que - What is the output of following code
let arrayOfLetters = ['a','b','c','d','e','f'];
const anotherArrayOfLetters = arrayOfLetters;
arrayOfLetters = []
console.log(anotherArrayOfLetters);;*/
let arrayOfLetters = ['a','b','c','d','e','f'];
const anotherArrayOfLetters = arrayOfLetters;
arrayOfLetters = []
console.log(anotherArrayOfLetters);

/*Que - What is the output of following code
let arr1 = [10, 12, 3.1];
let arr2 = [10, 12, 3.1];
console.log(arr1 == arr2);*/

let arr1 = [10, 12, 3.1];
let arr2 = [10, 12, 3.1];
console.log(arr1 == arr2)



/*Que - What is the output of following code
let originalArray = [1, 2, 3];
let copiedArray = originalArray.slice();
copiedArray.push(4);
console.log(originalArray);
console.log(copiedArray);*/

let originalArray = [1, 2, 3];
let copiedArray = (originalArray.slice())
copiedArray.push(4);
console.log(originalArray)
console.log(copiedArray)