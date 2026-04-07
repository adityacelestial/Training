// Coding Questions

// • Write code that demonstrates a variable declared with var inside a block being accessible outside it, while let is not.

// • Write nested functions to demonstrate lexical scope and the scope chain.

// • Demonstrate hoisting: show that a function declaration can be called before it appears in the code, but a function expression cannot.

// • Show variable shadowing: a local variable with the same name as an outer variable.


console.log(a)

for(var a=1;a<=10;a++)
{
    console.log(a)
}

// console.log(a)

// for(let a=1;a<=10;a++)
// {
//     console.log(a)
// }

// This will Throw an Reference Error

let a1=10

function outer()
{
    let b=20;
    function inner()
    {
        let c=30
        console.log(a1,b,c)
    }
    inner()
}
outer()




sampleOne()
// sampleTwo()  //this will throw an error
function sampleOne()
{
    console.log("function called before execution")
}

const sampleTwo=function() {console.log("Function cannot be called before execution")}