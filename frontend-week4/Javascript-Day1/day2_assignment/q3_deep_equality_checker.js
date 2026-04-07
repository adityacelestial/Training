// Q3. Deep Equality Checker

// Topics: Type Checking, Recursion, Object Comparison


// Problem Statement:

// Write a function deepEqual(a, b) that checks whether two values are deeply equal. It must handle: primitives, arrays (order matters), nested objects, and null.


// Input:

// console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }));

// console.log(deepEqual([1, [2, 3]], [1, [2, 3]]));

// console.log(deepEqual({ a: 1 }, { a: "1" }));

// console.log(deepEqual(null, null));

// console.log(deepEqual(null, {}));


// Output:

// true

// true

// false

// true

// false


// Constraints:

// • Do NOT use JSON.stringify()

// • Must use recursion for nested structures

// • Must handle null explicitly (since typeof null === "object")

// • Use strict equality (===) for primitives

function deepEqual(a, b) {
  // 1. Handle strict equality (covers primitives + same reference)
  if (a === b) return true;

  // 2. Handle null explicitly
  if (a === null || b === null) return false;

  // 3. If types are not objects → not equal
  if (typeof a !== "object" || typeof b !== "object") {
    return false;
  }

  // 4. Handle arrays vs objects mismatch
  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  // 5. Compare keys length (for objects)
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  // 6. Recursively compare each key
  for (let key of keysA) {
    if (!keysB.includes(key)) return false;

    if (!deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}


console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }));

console.log(deepEqual([1, [2, 3]], [1, [2, 3]]));

console.log(deepEqual({ a: 1 }, { a: "1" }));

console.log(deepEqual(null, null));

console.log(deepEqual(null, {}));