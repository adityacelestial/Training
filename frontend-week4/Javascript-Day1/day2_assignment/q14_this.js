// Q14. The this Problem — Fix the Context

// Topics: this, bind, Arrow Functions, setInterval


// Problem Statement:

// A Timer object has a start() method that uses setInterval to increment a seconds counter every second and log it. The code is broken because this is lost inside the callback. Fix it three ways.


// Input:

// // BUGGY CODE:

// const timer = {

// seconds: 0,

// start: function () {

// setInterval(function () {

// this.seconds++;

// console.log(`Elapsed: ${this.seconds}s`);

// }, 1000);

// },

// };

// timer.start(); // NaN or error


// Output:

// Elapsed: 1s

// Elapsed: 2s

// Elapsed: 3s

// ...


// Constraints:

// • Fix 1: Use bind(this) on the callback

// • Fix 2: Use an arrow function as the callback

// • Fix 3: Use a const self = this variable

// • Add a stop() method that clears the interval (store the interval ID)

// • Add a comment above each fix explaining why it works

const timer = {

    seconds: 0,

    start: function () {

    setInterval(function () {

    this.seconds++;

    console.log(`Elapsed: ${this.seconds}s`);

    }, 1000);

    },

};

timer.start()