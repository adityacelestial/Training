// Q13. Object Transformer Utilities

// Topics: Object.keys, Object.entries, reduce, Computed Property Names
// Problem Statement:

// Write the following utility functions:

// • pick(obj, keys) — returns a new object with only the specified keys

// • omit(obj, keys) — returns a new object without the specified keys

// • mapKeys(obj, fn) — transforms all keys using a function

// • mapValues(obj, fn) — transforms all values using a function

// Input:

// const user = { firstName: "Alice", lastName: "Smith", age: 25, password: "secret" };


// console.log(pick(user, ["firstName", "lastName"]));

// console.log(omit(user, ["password"]));

// console.log(mapKeys(user, key => key.toUpperCase()));

// console.log(mapValues({ a: 1, b: 2, c: 3 }, val => val * 10));
// Output:

// { firstName: "Alice", lastName: "Smith" }

// { firstName: "Alice", lastName: "Smith", age: 25 }

// { FIRSTNAME: "Alice", LASTNAME: "Smith", AGE: 25, PASSWORD: "secret" }

// { a: 10, b: 20, c: 30 }


// Constraints:

// • Each function must use Object.entries() or Object.keys() with reduce()

// • Use computed property names { [key]: value }

// • Do NOT mutate the original object

// • Each function must be a pure function (no side effects)

function pick(obj,keys)
{
    const outputObject={}
    console.log(keys)
    keys.map((key)=>outputObject[key]=obj[key])
    return outputObject;
}

function omit(obj,keys)
{
    const outputObject={}
    Object.keys(obj).forEach((key)=>{
        if(!(keys.includes(key)))
        {
            return outputObject[key]=obj[key]
        }
    })
    return outputObject

}

function mapKeys(obj,func)
{
    return Object.entries(obj).reduce((acc,[key,value])=>{
        key=func(key)
        acc[key]=value
        return acc
    },{})
}

function mapValues(obj,func)
{
    return Object.entries(obj).reduce((acc,[key,value])=>{
        value=func(value)
        acc[key]=value
        return acc
    },{})
}

const user = { firstName: "Alice", lastName: "Smith", age: 25, password: "secret" };


console.log(pick(user, ["firstName", "lastName"]));

console.log(omit(user, ["password"]));

console.log(mapKeys(user, key => key.toUpperCase()));

console.log(mapValues({ a: 1, b: 2, c: 3 }, val => val * 10));