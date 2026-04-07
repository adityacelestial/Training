const name="Aditya"
const age=23

const sampleObj={name,age}
console.log(sampleObj)

const user={
    name:"Aditya",
    greet(){
        console.log("HEllo Aditya")
    }
}

user.greet()

console.log("name" in user)
console.log("city" in user)

// Create a student object with name, age, grades (array), and a method getAverage() that computes the average grade.

// • Use Object.keys() and forEach() to print all key-value pairs of an object.

// • Use Object.entries() and reduce() to count the total value of all properties in a { product: price } object.

// • Demonstrate the difference between a shallow copy using Object.assign() / spread and a deep copy scenario.

const student={
    name:"Aditya",
    age:23,
    grades:[10,9,9,8],
    getAverage(){
        const sum=this.grades.reduce((acc,curr)=>acc+curr)
        return sum/this.grades.length
    }
}
console.log(student.getAverage())
Object.keys(student).forEach((x)=>{
    console.log(`${x}:${student[x]}`)
})
const items=[
    {
        item:"item1",
        price:4.99,
        qty:12
    },
    {
        item:"item2",
        price:3.99,
        qty:20
    },
    {
        item:"item3",
        price:9.99,
        qty:7
    },
    {
        item:"item4",
        price:14.99,
        qty:0
    }
]
const result=Object.entries(items)
console.log(result)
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

