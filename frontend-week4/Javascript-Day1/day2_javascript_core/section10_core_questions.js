// we can use the structured clone method
// only high level attributes copy and but not nested ones

// Destructure an array [10, 20, 30, 40, 50] to get the first two values and the rest in a separate array.

// • Destructure a user object { name, email, address: { city, zip } } with nested destructuring.

// • Write a function that accepts an object parameter and destructures it in the parameter list: function createUser({ name, email, role = "user" }).

// • Use the spread operator to merge two objects, with the second object’s properties overriding the first.

// • Use the spread operator to clone an array and add new elements at the beginning and end.

const [first,second,...remaining]=[10,20,30,40,50]
console.log(remaining)

const aditya={
    name:"Aditya",
    email:"aditya@gmail.com",
    address:{
        city:"banglore",
        zipcode:522005
    }
}

const {address:{city}}=aditya
console.log(city)

