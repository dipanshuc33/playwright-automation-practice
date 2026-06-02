
let basket = ["Apples" ,"Bananas", "Tomatoes"];
basket[3] = "milk"
basket.unshift("Bread") // arrays are mutable
console.log(basket)
basket.shift()
basket.pop()
console.log(basket)


let friends = ["Rahul", "Aman", "Priya", "Sneha"];
console.log(friends.sort())
console.log(friends.join() + " are going on a trip!")
console.log(friends.slice(0,2))


const palette = { red : "Red",
    yellow: "Yellow"
}



for(const x in palette){
  console.log(x, palette[x])
}

