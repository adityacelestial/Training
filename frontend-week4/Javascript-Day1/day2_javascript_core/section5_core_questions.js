// Write a for loop that prints numbers 1 to 20, but skips multiples of 3 using continue.

// • Use for...of to iterate over an array of strings and print each in uppercase.

// • Use for...in to iterate over an object’s keys and print each key-value pair.

// • Write a while loop that simulates a countdown from 10 to 1 and prints "Liftoff!" at the end.

for(let i=1;i<=20;i++)
{
    if(i%3==0)
    {
        continue;
    }
    else{
        console.log(i)
    }
}

let sampleStrings=["samplE1","aditya","ammu"]

for(let i of sampleStrings)
{
    console.log(i.toUpperCase())
}

user={
    name:"Aditya",
    age:23,
    city:"Banglore"
}

for(let key in user)
{
    console.log(`${key}:${user[key]}`)
}

let count=10
while(count>=0)
{
    console.log(count)
    if(count==0){
        console.log("liftoff!")
    }
    count=count-1;
}
