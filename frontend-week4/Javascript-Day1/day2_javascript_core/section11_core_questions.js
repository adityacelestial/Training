// Write a function formatUser(user) that returns a formatted string using template literals: "Name: Alice | Email: alice@mail.com | Role: Admin".

// • Use a template literal to build a multi-line HTML string for a card component.

// • Write a simple tagged template function highlight that wraps interpolated values in square brackets.


let user={
    name:"Aditya",
    email:"aditya@gmail.com",
    role:"Admin"
}

function formatUser(user)
{
    return `Name is ${user.name} with Email ${user.email} was in role ${user.role}`
}

console.log(formatUser(user))

const multiline=
`
        <picture>
            <source srcset="banglore.jpg" media="(min-width:800)">
            <source srcset="favicon.png" media="(
            max-width:799)">
            <img src="favicon.png">
    
        </picture>
`
console.log(multiline)
const name="Aditya"
function tags(strings,...values)
{
    console.log(strings)
    console.log(values)
}
tags`HEllo ${name}`
