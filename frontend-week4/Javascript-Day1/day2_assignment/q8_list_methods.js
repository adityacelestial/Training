// Q8. Array Pipeline — Student Grade Processor

// Topics: map, filter, reduce, sort, Method Chaining


// Problem Statement:

// Given an array of student objects, write a processing pipeline using method chaining (no intermediate variables).


// Input:

// const students = [

// { name: "Alice", scores: [85, 92, 78] },

// { name: "Bob", scores: [45, 55, 60] },

// { name: "Carol", scores: [90, 95, 88] },

// { name: "Dave", scores: [30, 40, 35] },

// { name: "Eve", scores: [72, 68, 75] },

// ];


// Output:

// [

// { name: "Carol", average: 91, grade: "A" },

// { name: "Alice", average: 85, grade: "B" },

// { name: "Eve", average: 71.67, grade: "C" }

// ]


// Constraints:

// • Step 1: map to compute average (rounded to 2 decimal places)

// • Step 2: filter to include only average >= 60

// • Step 3: sort by average descending

// • Step 4: map to assign grade: A (>=90), B (>=80), C (>=70), D (>=60)

// • Must be a single chained expression

// • Do NOT use for/while loops

const students = [

{ name: "Alice", scores: [85, 92, 78] },

{ name: "Bob", scores: [45, 55, 60] },

{ name: "Carol", scores: [90, 95, 88] },

{ name: "Dave", scores: [30, 40, 35] },

{ name: "Eve", scores: [72, 68, 75] },

];

const avgStudents=students.map(x=>{
    const avg=(x["scores"].reduce((acc,curr)=>acc+curr,0)/x["scores"].length).toFixed(2)
    return {...x,average:avg}
}).filter(x=>x["average"]>=60).map(x=>{
    const grade=x["average"]<90? x["average"]<80? (x["average"]<70? "D":"C"):"B":"A"
    return {...x,grade:grade}
})

console.log(avgStudents)

//add sorting function
