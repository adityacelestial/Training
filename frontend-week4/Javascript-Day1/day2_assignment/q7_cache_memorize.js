function memorize(func) {
  let memory = {};

  return function (n) {
    if (n in memory) {
      console.log("Found in the Cache:");
      return memory[n];
    } else {
      const result = func(n);
      memory[n] = result;
      console.log("Initialized the function");
      return result;
    }
  };
}

const slowSquare = (n) => {
  for (let i = 0; i < 1e8; i++) {} 
  return n * n;
};

const fastSquare = memorize(slowSquare);

console.log(fastSquare(5));
console.log(fastSquare(5));
console.log(fastSquare(10));
console.log(fastSquare(8));
console.log(fastSquare(8))