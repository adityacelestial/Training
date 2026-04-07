"use strict";

function isString(value) {
    return typeof value === 'string';
}

function first(arr) {
    return arr[0];
}
function last(arr) {
    return arr.length > 0 ? arr[arr.length - 1] : undefined;
}
function on(event, callback) {
    console.log(`Attached listener for: ${event}`);
}
function createResponse(data, status) {
    return {
        data,
        status,
        success: status >= 200 && status < 300
    };
}
const input = "TypeScript";
if (isString(input))
    console.log(input.toLowerCase());
on("click", (data) => console.log(data.x));
const userRes = createResponse({ id: 1, name: "Alice" }, 200);
console.log(userRes.data.name);
console.log(userRes);
