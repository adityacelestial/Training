const message:string="Hello Typescript"
console.log(message)

// basic functions and optional parameters


function greet(name:string,age?:number):string
{
    if(age)
    {
        return `HEllo ${name} you are ${age}`
    }
    else{
        return `Hello ${name}`
    }
   
}

console.log(greet("Aditya",123))
console.log(greet("aditya"))


const user={
    name:"Aditya",
    age:25
}

console.log(user.name)
// console.log(user.email)  typescript will throw an error unlike the javascript

let score=100;
// score="higgh";  this will also throw an error
console.log(score)

// tuples

let tuple:[string,number];
tuple=["aditya",120]
console.log(tuple)

tuple.push(55)
console.log(tuple)

// readonly tuples

let sample2:readonly [number,string]=[10,"ADitya"]
console.log(sample2)

// sample2.push(120)
// console.log(sample2)


// typeguards

function isNumber(val:unknown):val is number{
    return typeof val==="number"
}



const data:unknown=42;
console.log(data)
if(isNumber(data))
{
    console.log(data.toFixed(2))
}
// console.log(data.toFixed(2))  this will throw an error


// generics<T> 
// generics will allow us to write the function and work with multiple types while maintaining "type memory"
// we use the placeholder
function wrapInArray<T>(item:T):T[]{
    return [item]

}

// here T is a placeholder if we are not sure about the type of variable into the functions

console.log(wrapInArray(1))

// restricting to specific keys

interface User{
    id:number,
    username:string;
}
function getProperty<K extends keyof User>(user:User,key:K)
{
    return user[key]
}

const user:User={
    id:2,
    username:"Aditya"
}

console.log(getProperty(user,"id"))

