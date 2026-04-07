// Coding Questions

// • Write code that demonstrates the difference between == and === with at least 3 examples.

// • Write a function that checks whether a value is truthy or falsy and returns a descriptive string.
// /
// • Demonstrate type coercion by adding a string and a number, comparing a string and a number with ==, and using !! to convert values to boolean.

// • Use ?? and ?. to safely access a nested property that may not exist.

let firstVar=10
let secondVar="10"

console.log(firstVar==secondVar)
console.log(firstVar===secondVar)

firstVar=true
secondVar=1
console.log(firstVar==secondVar)
console.log(firstVar===secondVar)


firstVar=undefined
secondVar=null
console.log(firstVar==secondVar)
console.log(firstVar===secondVar)

function checktruthy(value)
{
    if(value)
    {
        return "This is a truthy value"
    }
    else{
        return "this is a falsy value"
    }
}

console.log(checktruthy(10))

console.log(1=='1')
console.log(1+'1')
console.log(!!1)
console.log(!!null)

// !! will convert the truthy values to true and falsy values to false
console.log(!1)

user={
    name:"Aditya"
}

console.log(user?.name??"Guest")