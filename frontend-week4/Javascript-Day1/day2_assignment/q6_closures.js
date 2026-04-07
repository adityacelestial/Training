// Q6. Closure — Wallet with Private State

// Topics: Closures, Data Privacy, Higher-Order Functions


// Problem Statement:

// Create a createWallet(ownerName, initialBalance) function that returns an object with methods: deposit(amount), withdraw(amount), getBalance(), getOwner(), and getHistory(). The balance and transaction history must be fully private.


// Input:

// const wallet = createWallet("Alice", 1000);

// wallet.deposit(500);

// wallet.withdraw(200);

// console.log(wallet.getBalance());

// console.log(wallet.getHistory());

// console.log(wallet.getOwner());

// wallet.withdraw(2000);


// Output:

// 1300

// [

// { type: "deposit", amount: 500, balance: 1500 },

// { type: "withdraw", amount: 200, balance: 1300 }

// ]

// "Alice"

// Error: Insufficient balance. Current balance: 1300


// Constraints:

// • Balance and history must NOT be accessible as properties (true privacy via closure)

// • deposit() and withdraw() must validate: amount > 0, withdrawal cannot exceed balance

// • Throw Error with descriptive messages for invalid operations

// • Each history entry: { type, amount, balance }

function createWallet(ownerName,initialBalance)
{
    const owner=ownerName
    let balence=initialBalance
    const history=[]

    return {
        deposit(value){
            if(value<0)
            {
                console.log("DEposit mus be positive")
                return;
            }
            else{
                balence+=value
                history.push({type:"Deposit",amount:value,balence:balence})
            }
        },
        withdraw(value)
        {
            if(value>balence)
            {
                console.log("Balence cannot be negative")
            }
            else{
                balence=balence-value;
                history.push({type:"Withdraw",amount:value,balence:balence})

            }
        },
        getBalance(){
            return balence
        },
        getHistory(){
            return history
        },
        getOwner()
        {
            return owner
        }
    }
}

const wallet=createWallet("ADitya",1000)

wallet.deposit(500);

wallet.withdraw(200);

console.log(wallet.getBalance());

console.log(wallet.getHistory());

console.log(wallet.getOwner());
wallet.deposit(500)

wallet.withdraw(1500);
