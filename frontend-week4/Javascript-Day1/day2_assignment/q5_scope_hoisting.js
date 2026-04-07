// Q5. Scope & Hoisting Bug Fix

// Topics: var vs let, Block Scope, Closures in Loops, setTimeout


// Problem Statement:

// The following code is supposed to print 0, 1, 2, 3, 4 with a 1-second gap — but it prints 5 five times instead. Explain the bug and fix it two ways.


// Input:

// // BUGGY CODE:

// for (var i = 0; i < 5; i++) {

// setTimeout(function () {

// console.log(i);

// }, i * 1000);

// }


// Output:

// 0 (at ~0s)

// 1 (at ~1s)

// 2 (at ~2s)

// 3 (at ~3s)

// 4 (at ~4s)


// Constraints:

// • Fix 1: Replace var with let — explain why this works

// • Fix 2: Keep var but wrap the setTimeout inside an IIFE that captures i

// • Add a comment above each fix explaining the scoping mechanism that makes it work

for (var i = 0; i < 5; i++) {

    (function (){setTimeout(function () {

    console.log(i);

    }, i * 1000)})();

}

// 

//what happening is the aouter loop will run 5 times by the time inner setTimeout function wait for 1sec
// thats why we are experiancing it as i is defined in for loop it can influence the variable inside setTimeout

// for (let i = 0; i < 5; i++) {

//     setTimeout(function () {

//     console.log(i);

//     }, i * 1000);

// }

// var does not create the a new memory slot for each iteration so the value fo i will be changes bythe time setTimerout function wait

// in let a new memory slot was created for each iteration so the value of i will be preserved for each setTimeout function