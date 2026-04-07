// Q9. Utility Functions with Array Methods

// Topics: reduce, Set, flat, Callbacks


// Problem Statement:

// Write the following utility functions using only array methods (no for/while loops):

// • groupBy(arr, key) — groups an array of objects by a given key property (use reduce)

// • unique(arr) — returns unique values preserving order (use filter with indexOf)

// • chunk(arr, size) — splits an array into chunks of the given size (use reduce)

// • zip(arr1, arr2) — combines two arrays into an array of pairs (use map)


// Input:

// const people = [

// { name: "Alice", dept: "Engineering" },

// { name: "Bob", dept: "Marketing" },

// { name: "Carol", dept: "Engineering" },

// { name: "Dave", dept: "Marketing" },

// { name: "Eve", dept: "HR" },

// ];

// console.log(groupBy(people, "dept"));

// console.log(unique([1, 2, 2, 3, 4, 4, 5]));

// console.log(chunk([1, 2, 3, 4, 5, 6, 7], 3));

// console.log(zip(["a", "b", "c"], [1, 2, 3]));


// Output:

// { Engineering: [{...}, {...}], Marketing: [{...}, {...}], HR: [{...}] }

// [1, 2, 3, 4, 5]

// [[1, 2, 3], [4, 5, 6], [7]]

// [["a", 1], ["b", 2], ["c", 3]]


// Constraints:

// • Each function must use array methods only (no for/while)

// • groupBy must use reduce

// • chunk must use reduce

// • unique must NOT use Set — use filter with indexOf

function groupby(arr,key)
{
    const result=arr.reduce((acc,curr)=>{

        if(curr[key] in acc)
        {
            acc[curr[key]].push(curr)
        }
        else{
            acc[curr[key]]=[curr]
        }
        return acc
    },{})
    console.log(result)
}

function unique(arr)
{
    const result=arr.filter((num,index)=>arr.indexOf(num)==index)
    return result
}


function chunk(arr,size)
{
    const result=arr.reduce((acc,curr,index,arr)=>{
        if(index%size==0)
        {
            acc.push(arr.slice(index,index+size))
        }
        return acc
    },[])
    return result
}

function zip(arr1,arr2)
{
    const result=arr1.map((x,index)=>[x,arr2[index]])
    return result;
}

const people = [

{ name: "Alice", dept: "Engineering" },

{ name: "Bob", dept: "Marketing" },

{ name: "Carol", dept: "Engineering" },

{ name: "Dave", dept: "Marketing" },

{ name: "Eve", dept: "HR" },

];

console.log(groupby(people,"dept"))
console.log(unique([1, 2, 2, 3, 4, 4, 5]));
console.log(chunk([1, 2, 3, 4, 5, 6, 7], 3));
console.log(zip(["a", "b", "c","d"], [1, 2, 3]));