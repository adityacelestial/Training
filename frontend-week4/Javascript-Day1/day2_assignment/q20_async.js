

function fetchUser(userId) {
  console.log(`Fetching user ${userId}...`)

  return new Promise((resolve,reject)=>{
    console.log(`FetchUser function called at ${new Date()}`)
    setTimeout(()=>{
        if(userId>5){
            reject(new Error("UserId exceeded the limit"))
        }
        else if(userId==1)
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
    console.log(2500)
    resolve({total:2000})
  }, 1000);
    
    })
  
 
}


async function getdetails(userId)
{
    console.log(`sequentially`)
    try{

        const output=await fetchUser(userId)
        console.log(`FetchUser function called at ${new Date()}`)
        const orders=await fetchOrders(output["userName"])
        console.log(`FetchOrders function called at ${new Date()}`)
        const total=await fetchOrderTotal(orders["orderId"])
        console.log(`FetchOrderTotal function called at ${new Date}`)
        console.log(`The total amount is ${total}`)
    }
    catch(err)
    {
        console.log(err)
    }

}

async function getdetails()
{
    console.log(`sequentially`)
    try{
        const output=await fetchUser(1)
        const output1=await fetchUser(2)
        const output2=await fetchUser(3) 
    }
    catch(err)
    {
        console.log(err)
    }

}

//getdetails()

async function concurrently()
{
    console.log("concurrently")
    const outputs=await Promise.all([fetchUser(1),fetchUser(2),fetchUser(3)])
}

async function retryfetch(user_id,max_attempts)
{
    for(let attempt=1;attempt<=max_attempts;attempt++)
    {
        try{
            const result=await fetchUser(user_id)
            break;
        }
        catch(err)
        {
            console.log(`Attempt ${attempt} was failed:${err}`)
            
        }
        
    }

}


//concurrently()

retryfetch(10,3)