//primitive datatype
//Piyush - String
//10000 - number
//true -boolean

/*
1. numenber 
2. String 
3. Boolean
4. null
5. undefined
simple and Big int */

console.log("hiwhatsap")

console.log(math.PI)

israining= true
isfoliday= false
console.log(typeof(isfoliday))

let storenum =3
let star = storenum
console.log(typeof(star))

let storenum =3
let star = storenum
console.log(typeof(storenum))

let word = "JavaScript"
console.log(word[0])
console.log(word[word.length-1])
word[0] = "K"
console.log(word)

let color = " blue ";
console.log(color.length)
console.log(color.toUpperCase())
console.log(color.trim().toUpperCase())

let song = "Never gonna give you up!";
console.log(song.indexOf('give'))
console.log(song.indexOf('z'))


let sport = "Cricket";
console.log(sport.slice(1,4))
console.log(sport.slice(0, 0))

let msg = "I love cats. Cats are amazing!";
num = msg.replace('I', 'you')
console.log(num.replace('cats', 'dog'))

let fruits = "apple,banana,grapes";
console.log(fruits.split(""))

let msg3 ="I love JavaScript"
console.log(msg3.includes('Java'))

let message = `Hello John!
Welcome to JavaScript class.
Have fun coding!`;

console.log(message)

let lang = "JavaScript";
let year = 1995; 
let str3 = `${lang} was created in ${year}!`

console.log(str3)

// Bill Splitter with Operator Precedence
let totalBill = 2000;
let numberOfPeople = 4;
let tipPercent = 10;

let rweight = Math.random()*100
let Aweight = Math.random()*100
let rheight = Math.random()*100
let Aheight = Math.random()*100

console.log(rweight)
console.log(Aweight)

rbmi = rweight/rheight**2
Abmi = Aweight/Aheight**2 

if(rbmi>Abmi){
    console.log(`"Rahul BMI is ${rbmi} is greater than Aman BMI which is ${Abmi}"`)
}
    else{
        console.log(`"Aman BMI is ${rbmi} is greater than Rahul BMI which is ${Abmi}"`)
}
    

let sentence = " Javascript is Awesome! javascript is Fun. ";
console.log(sentence.trim().replace("Awesome","Powerful").replace("javascript","Js"))
let sen = sentence.trim().replace("Awesome","Powerful").replace("javascript","Js")
console.log(sen.indexOf("Fun"))
sen1= (sen.slice(0,13))
sen2= (sen.slice(22))
console.log(sen1 + sen2)

str3= "seven"
console.log(str3.length)

let Password ="Mumbai@123 "
Password = Password.trim()
let value = Password.includes("password")
let len = Password.length
if(len > 8 && value !== true){
console.log("Password is strong")
}
else{
    console.log("Password is weak")
}

let _validName = "ok";
let $alsoValid = "yes";
let 3invalid = "no"; // should error
let new = "bad"; // keyword
let fullName = "John Doe";

