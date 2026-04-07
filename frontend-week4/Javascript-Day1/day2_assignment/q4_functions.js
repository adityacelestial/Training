// Q4. Three Function Forms with Rest & Defaults

// Topics: Function Declaration, Expression, Arrow, Default Params, Rest Params


// Problem Statement:

// Write a function calculateTotal(prices, taxRate = 0.18, ...discounts) that: sums all values in the prices array, subtracts each discount sequentially, then applies the tax rate to the remaining amount. Implement it in all three forms (declaration, expression, arrow). Demonstrate hoisting by calling the declaration form before its definition.


// Input:

// const prices = [500, 300, 200];

// console.log(calculateTotal(prices, 0.18, 50, 30));

// console.log(calculateTotal(prices));

// console.log(calculateTotal(prices, 0.05));


// Output:

// 1085.6 // (1000 - 50 - 30) = 920, 920 * 1.18 = 1085.6

// 1180 // 1000 * 1.18

// 1050 // 1000 * 1.05


// Constraints:

// • Write the function in all three forms: declaration, expression, arrow

// • Call the declaration form before it is defined to prove hoisting works

// • Call the expression/arrow form before definition to show it throws a ReferenceError

// • Total amount before tax cannot go below 0 (clamp after discounts)





const prices = [500, 300, 200];
console.log(calculatePrice(prices, 0.18, 50, 30));

console.log(calculatePrice(prices));

console.log(calculatePrice(prices, 0.05));




// console.log(calculatePriceExpression(prices, 0.18, 50, 30));

// console.log(calculatePrice(prices));

// console.log(calculatePriceExpression(prices, 0.05));



// console.log(calculatePriceArrow(prices, 0.18, 50, 30));

// console.log(calculatePriceArrow(prices));

// console.log(calculatePriceArrow(prices, 0.05));


// the above codes will throw errors

function calculatePrice(price,tax=0.18,...discounts)
{
    const total=price.reduce((acc,current)=>acc+current,0)
    let afterDiscount=discounts.reduce((acc,current)=>acc-current,total)
    afterDiscount=Math.max(0,afterDiscount)

    const afterTax=afterDiscount*(1+tax)
    return afterTax
}
// const prices = [500, 300, 200];
// console.log(calculatePrice(prices, 0.18, 50, 30));

// console.log(calculatePrice(prices));

// console.log(calculatePrice(prices, 0.05));

const calculatePriceExpression=function(price,tax=0.18,...discounts) {
    const total=price.reduce((acc,current)=>acc+current,0)
    let afterDiscount=discounts.reduce((acc,current)=>acc-current,total)
    afterDiscount=Math.max(0,afterDiscount)

    const afterTax=afterDiscount*(1+tax)
    return afterTax
}

const calculatePriceArrow=(price,tax=0.18,...discounts)=>{
    const total=price.reduce((acc,current)=>acc+current,0)
    let afterDiscount=discounts.reduce((acc,current)=>acc-current,total)
    afterDiscount=Math.max(0,afterDiscount)

    const afterTax=afterDiscount*(1+tax)
    return afterTax
}