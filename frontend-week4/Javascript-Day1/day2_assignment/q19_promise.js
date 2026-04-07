// Q19. Promises — Convert, Chain & Run Concurrently

// Topics: Promise Constructor, .then/.catch, Promise.all, Promise.allSettled, Promise.race


// Problem Statement:

// (a) Convert all three callback functions from Q18 into Promise-based versions.

// (b) Chain them using .then() to get the same result.

// (c) Use Promise.all() to fetch 3 users concurrently (userId 1, 2, 3).

// (d) Use Promise.allSettled() to attempt fetching users 1, 2, 10 (10 will fail) and log successes and failures separately.

// (e) Use Promise.race() to race fetchUser(1) against a 500ms timeout.


// Input:

// // Part (b) - Chain

// fetchUser(1)

// .then(user => fetchOrders(user.id))

// .then(order => fetchOrderTotal(order.orderId))

// .then(result => console.log("Total:", result.total))

// .catch(err => console.error("Error:", err.message));


// // Part (c) - Concurrent

// const users = await Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)]);


// // Part (d) - AllSettled

// const results = await Promise.allSettled([fetchUser(1), fetchUser(2), fetchUser(10)]);


// // Part (e) - Race with timeout

// const timeout = new Promise((_, reject) =>

// setTimeout(() => reject(new Error("Timeout")), 500));

// const result = await Promise.race([fetchUser(1), timeout]);


// Output:

// // Part (b): Total: 2500

// // Part (c): [{ id: 1, name: "alice" }, { id: 2, name: "bob" }, { id: 3, name: "carol" }]

// // Part (d): fulfilled {id:1...}, fulfilled {id:2...}, rejected Error: User not found

// // Part (e): { id: 1, name: "alice" } OR Error: Timeout


// Constraints:

// • Convert using new Promise((resolve, reject) => { ... })

// • Chain must use a single .catch() at the end

// • Promise.all() must handle the case where one fails (wrap in try/catch)

// • Promise.allSettled() must log each result’s status and value or reason

// • Timeout must reject with an Error("Timeout") message



function fetchUser(userId) {
  console.log(`Fetching user ${userId}...`)

  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if(userId>5){
            reject(new Error("UserId exceeded the limit"))
        }
            if(userId==1)
        {
            resolve({userId:userId,userName:"alice"})
        }
        else if(userId==2)
        {
            resolve({userId:userId,userName:"Bob"})
        }
        else if(userId==3)
        {
            resolve({userId:userId,userName:"carol"})
        }
    },1000)


  })

}

function fetchOrders(userName) {
  console.log(`Fetching orders for ${userName}...`);
    return new Promise((resolve,reject)=>{
          setTimeout(() => {
    if (!userName) {
      reject( new Error("Invalid user"))
    }
    resolve({ orderId: "ORD-101" });
  }, 1000);
    })

}

function fetchOrderTotal(orderId) {
  console.log(`Fetching total for order ${orderId}...`);
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
    if (!orderId) {
      reject(new Error("Invalid order ID"))
    }
  }, 1000);
  resolve({total:2500});
    })
  
 
}

// fetchUser(1)
//   .then(user => fetchOrders(user.userId))   
//   .then(order => fetchOrderTotal(order.orderId)) 
//   .then(result => console.log(`The total Cost was ${result.total}`)) 
//   .catch(err => console.log(`The error occured ${err.message}`));


// try{
//     const results=await Promise.all([fetchUser(1),fetchUser(2),fetchUser(3)])
//     console.log(results)
// }
// catch(err){
//     console.log(err)
// }



// try{
//     const results=await Promise.allSettled([fetchUser(1),fetchUser(2),fetchUser(10)])
//     console.log(results)
// }
// catch(err)
// {
//     console.log(err)
// }

const timeout=()=> new Promise((_,reject)=>setTimeout(()=>reject(new Error("Time out")),500))

try{
    const result=await Promise.race([fetchUser(1),fetchUser(2),fetchUser(3),timeout( )])
    console.log("Race condition",result)
}
catch(err)
{
    console.log(err);
}