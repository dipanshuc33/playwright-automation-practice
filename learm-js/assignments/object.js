/*Assignment 1: Student Report Card
Create an object to represent a student. It should include:
● name
● class
● rollNumber
● marks (an object with subjects as keys and marks as values)
Tasks:
● Print the student’s name and class.
● Print the marks in each subject.
● Add a new subject with marks.
● Calculate the average marks.*/

const student = { stname: "raja",
                  class : "third",
             rollNumber : 28,
                  marks : {Math:78, sceince:78, english: 78}
               }
console.log(student.stname,student.class)
console.log(student.marks.Math)
student.marks.computers = 90;

console.log((student.marks.Math +student.marks.sceince +student.marks.english)/3)

/*Assignment 2: Movie Details
Create an object movie with the following properties:
● title, releaseYear, language, rating, and cast (an array of actor names)
Tasks:
● Print a sentence like:
"Inception (2010) is an English movie with rating 8.8."
● Add a new actor to the cast.
● Change the rating.
● Print all cast members in a single line separated by commas.*/

const movie ={ tittle: "forwardRef",
    releaseyear: 1998,
    language: "hindi",
    rating : 8.8 ,
    cast : ["arun","Shera","priya"]
}

console.log(`${movie.tittle} is a ${movie.language} movie with rating ${movie.rating}.`)

movie.cast[movie.cast.length] = "salma"
console.log(movie.cast)

movie.rating = 9.0 
console.log(movie.rating)
console.log(movie.cast.join())

/*Assignment 3: Shopping Cart Item
Create an object representing an item in an online shopping cart:
● productName, price, quantity, category
Tasks:
● Calculate the total cost = price * quantity
● Change the quantity to simulate the user adding 2 more items.
● Add a new key isAvailable with value true

● Print a summary message:
"You have 3 T-Shirts in your cart. Total cost is ₹900.*/

const item ={productName : "milk",
    price: 150,
    quantity:  2,
    category : "liquiditem"
}

let totalcost = item.price * item.quantity
item.isAvailable = true
item.quantity += 2
totalcost = item.price * item.quantity
console.log(item)

console.log(`you have ${item.quantity} ${item.productName} in your cart. Total cost is ${totalcost}.`)

/*Assignment 4: Contact List
Create an object for a contact in a phonebook:
● name, phone, email, address (object with city, state, zip)
Tasks:
● Print the full address as a single string.
● Update the email.
● Add a new key isFavorite set to true.
● Delete the zip property from the address.*/

const phonebook = {cname:"dipa",
     phone: 176,
    email:"1Qgmail.com",
    address:{city:"jabalpur", state:"madhyapradesh", zip:"9090"}
}
phonebook.email="dip@quz"
phonebook.isFavourite = true
console.log(`${phonebook.address.city} ${phonebook.address.state} ${phonebook.address.zip}`)

delete phonebook.address.zip 

console.log(`${phonebook.address.city} ${phonebook.address.state} ${phonebook.address.zip}`)



/*Assignment 5: Bank Account Simulation
Create an object bankAccount with:
● accountHolder, balance, accountType, isActive
Tasks:
● Deposit ₹5,000 to the account (increase balance)
● Withdraw ₹2,000 (reduce balance)
● If balance is below ₹1,000, set isActive to false
● Print a message showing the updated balance and status*/

const bankAccount = { accounholder:"dipanshu",
    balance: 4000,
    accountType : "saving",
    isActive :  true
} 

 bankAccount.balance += 5000
 bankAccount.balance -= 8500

 if(bankAccount.balance < 1000 ){
    bankAccount.isActive= false
    console.log("updated balance is", bankAccount.balance, "and bank account is not active" )
 }
 else 
    console.log("updated balance is", bankAccount.balance )

 
