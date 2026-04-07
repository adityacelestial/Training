let arr=[1,2,3]
arr.push(4)
console.log(arr)

arr.pop()
console.log(arr)
arr.pop(1)
console.log(arr)

// shift will remove element from the first of an array

arr.shift()
console.log(arr)
arr.unshift(1)
console.log(arr)

// we use splice to add or remove the elements
arr.sort()
console.log(arr)

arr.unshift(3)
console.log(arr)

arr.sort()
console.log(arr)

// in descending order

arr.sort((a,b)=>b-a)
console.log(arr)

arr.splice(1,1)
console.log(arr)

arr.splice(1,0,2,3,4,5,6)
console.log(arr)
arr.sort((a,b)=>b-a)
console.log(arr)

// map functions

let newarr=[1,2,3,4,5,6]
let result=newarr.map(x=>x*2)
console.log(result)

// filter
const evennumbers=newarr.filter(x=>x%2==0)
console.log(evennumbers)

// reduce functions
let sumresult=newarr.reduce((acc,curr)=>acc+curr,0)
console.log(sumresult)

let findnum=newarr.find(x=>x>2)
console.log(findnum)

findnumindex=newarr.findIndex(x=>x>2)
console.log(findnumindex)

let resultsome=newarr.some(x=>x>2)
console.log(resultsome)

let resultevery=newarr.every(x=>x>2)
console.log(resultevery)

let nestedarr=[1,2,[3,4,[4,5]]]
console.log(nestedarr.flat(Infinity))

console.log(newarr.includes(1))

newarr.forEach(x=>console.log(x**2))

// • Given an array of numbers, use map() to return a new array with each number doubled.

// • Given an array of objects with name and age properties, use filter() to return only those aged 18+.

// • Use reduce() to compute the total price from an array of { item, price, qty } objects.

// • Use find() to locate the first user with a specific email from an array of user objects.

// • Chain filter() and map(): from a list of products, get the names of all products that are in stock.

// • Use sort() to sort an array of strings alphabetically and an array of numbers numerically (demonstrate the comparator function).

sampleArr=[1,2,3,4]
const doublearray=sampleArr.map(x=>x*2)
console.log(doublearray)

sampleObjects=[
    {
        name:"Aditya",
        mail:"aditya@gmail.com",
        age:17
    },
    {
        name:"Ammu",
        mail:"aditya@gmail.com",
        age:15
    },
    {
        name:"Srinivasarao",
        mail:"aditya@gmail.com",
        age:29
    },
    {
        name:"RajyaLakshmi",
        mail:"aditya@gmail.com",
        age:31
    },
    {
        name:"Srinivasarao",
        mail:"aditya@gmail.com",
        age:45
    }
]


const majorPeople=sampleObjects.filter(x=>x.age>18)
console.log(majorPeople)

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

const totalprice=items.reduce((arr,curr)=>arr+Number(curr.price),0)
console.log(totalprice)

const emailitem=sampleObjects.find(x=>x.mail='aditya@gmail.com')
console.log(emailitem)
const names=items.filter(x=>x.qty!=0).map(x=>x.item)
console.log(names)

unOrdered=[3,4,2,7,5,3]
console.log(unOrdered.sort((a,b)=>b-a))

