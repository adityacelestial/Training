// Q11. Object Deep Merge

// Topics: Objects, Recursion, Spread Operator, Type Checking


// Problem Statement:

// Write a function deepMerge(target, source) that deeply merges two objects. Nested objects should be merged recursively. Arrays should be concatenated. Primitive values from source should override target.


// Input:

// const defaults = {

// server: { port: 3000, host: "localhost" },

// database: { url: "localhost:5432", pool: { min: 2, max: 5 } },

// features: ["auth"],

// };

// const overrides = {

// server: { port: 8080 },

// database: { pool: { max: 20 } },

// features: ["logging"],

// debug: true,

// };

// console.log(deepMerge(defaults, overrides));


// Output:

// {

// server: { port: 8080, host: "localhost" },

// database: { url: "localhost:5432", pool: { min: 2, max: 20 } },

// features: ["auth", "logging"],

// debug: true

// }


// Constraints:

// • Use recursion for nested objects

// • Arrays must be concatenated, not overwritten

// • Must handle null (treat as a primitive, not an object)

// • Do NOT mutate the original target or source objects

// • Must work for any depth of nesting

function deepMerge(target,source)
{
    if(!isObject(target)) return clone(target);
    if(!isObject(source)) return clone(source);

    const result={...target};

    for(let key in source)
    {
        const tval=target[key];
        const sval=source[key];

        if(Array.isArray(tval) && Array.isArray(sval))
        {
            result[key]=[...tval,...sval]
        }
        else if(isObject(tval) && isObject(sval))
        {
            result[key]=deepMerge(tval,sval)

        }
        else{
            result[key]=clone(sval)
        }
    }
    return result;
}

function isObject(val)
{
    return val!==null && typeof val==="object";
}

function clone(val)
{
    if(Array.isArray(val)) return [...val];
    if(isObject(val)) return {...val};
    return val;
}


const defaults = {

server: { port: 3000, host: "localhost" },

database: { url: "localhost:5432", pool: { min: 2, max: 5 } },

features: ["auth"],

};

const overrides = {

server: { port: 8080 },

database: { pool: { max: 20 } },

features: ["logging"],

debug: true,

};

console.log(deepMerge(defaults, overrides));