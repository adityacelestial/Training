const delay=(ms)=>new Promise(resolve => setTimeout(resolve,ms))

delay(2000).then(()=>console.log("This is a sample promise"))