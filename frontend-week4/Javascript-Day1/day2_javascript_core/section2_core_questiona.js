// Declare variables using var, let, and const and demonstrate their scoping differences inside a block.

// • Show that a const object can have its properties modified but cannot be reassigned.

// • Demonstrate hoisting behavior: access a var and a let variable before their declaration lines.

var sample=10;
let sample2=20;
const sample3=30;

console.log(sample,sample2,sample3)

const samplelist=[1,2,3];
// samplelist=[1,2,3,4]  this will throe an error
samplelist.push(4)
console.log(samplelist)


console.log(b) // initialuzed with undeifined
// console.log(a) error due to TDZ

let a=10
var b=10

