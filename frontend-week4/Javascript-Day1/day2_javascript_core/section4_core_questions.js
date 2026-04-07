// Coding Questions

// • Write a function that takes an HTTP status code and returns a category string (success, redirect, client_error, server_error, unknown) using if/else if.

// • Rewrite the above using a switch statement.

// • Use short-circuit evaluation to provide a default username: if user.name exists use it, otherwise use "Guest".

function httpcategory(req)
{
    if(req>=200  && req<300){
        console.log('success')
    }
    else if (req>=300 && req<400)
    {
        console.log("Redirect")
    }
    else if (req>=400 && req<500){
        console.log("client_error")
    }
    else if(req>=500 && req<600)
    {
        console.log("Server_error")
    }
    else{
        console.log("Unknown error")
    }
}

httpcategory(204)
httpcategory(305)
httpcategory(404)
httpcategory(500)
httpcategory(999)
http=409
switch(http) {
    case 200:
        console.log("success")
        break
    case 201:
        console.log("created")
        break
    case 304:
        console.log("migrated")
        break
    case 400:
        console.log("bad request")
        break
    case 404:
        console.log("not found")
        break
    case 500:
        console.log("Internal Server error")
        break
    default:
        console.log("Unknown Error")
}


// short circuiting

user={
    name:"aditya"
}

console.log(user?.name||"Guest")