// Write the same function (compute the area of a rectangle) as: a function declaration, a function expression, and an arrow function.

// • Write a function greet(name, greeting = "Hello") with a default parameter, and call it with and without the second argument.

// • Write a function sum(...numbers) using rest parameters that returns the sum of any number of arguments.

// • Write a higher-order function operate(a, b, operation) that accepts two numbers and a callback function to perform the operation.


function rectangleArea(a,b)
{
    return a*b;
}

let areaOfRectangle=function(a,b) {return a*b;}

const areaRectange=(a,b)=>a*b

console.log(rectangleArea(10,4))
console.log(areaOfRectangle(10,4))
console.log(areaRectange(10,4))


function greet(name,greet="hello")
{
    return `${greet} ${name} how are you`
}

console.log(greet("Aditya"))

function sumOfNumbers(...numbers)
{
    let sum=0;
    numbers.forEach(num=>sum+=num)
    return sum
}
console.log(sumOfNumbers(1,2,3,4))


function operation(a,b)
{
    console.log("operation sum")
    return a+b
}
function operate(a,b,operation)
{
    console.log("operte")
    return operation(a,b)
}

console.log(operate(1,2,operation));

(function () {console.log("I Run immediately")})()



