// Q17. Prototype Chain Explorer

// Topics: Constructor Functions, prototype, Object.create, instanceof


// Problem Statement:

// Without using class syntax, create a Vehicle constructor function with a drive() method on its prototype. Create Car that inherits from Vehicle using Object.create for prototype linkage and Vehicle.call(this, ...) for the constructor.


// Input:

// const car = new Car("Toyota", "Camry", 2024);

// car.drive();

// car.honk();

// console.log(car instanceof Car);

// console.log(car instanceof Vehicle);

// console.log(Object.getPrototypeOf(Object.getPrototypeOf(car)) === Vehicle.prototype);


// Output:

// Toyota Camry (2024) is driving

// Toyota Camry (2024) honks: Beep beep!

// true

// true

// true


// Constraints:

// • Do NOT use class syntax

// • Vehicle(make, model, year) with drive() on Vehicle.prototype

// • Car(make, model, year) calls Vehicle.call(this, ...) and sets Car.prototype = Object.create(Vehicle.prototype)

// • Restore Car.prototype.constructor = Car

// • Add honk() method to Car.prototype

// • Verify chain: car → Car.prototype → Vehicle.prototype → Object.prototyp



function Vehicle(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
}


Vehicle.prototype.drive = function () {
  console.log(`${this.make} ${this.model} (${this.year}) is driving`);
};



function Car(make, model, year) {
  // Call parent constructor
  Vehicle.call(this, make, model, year);
}


Car.prototype = Object.create(Vehicle.prototype);


Car.prototype.constructor = Car;

Car.prototype.honk = function () {
  console.log(`${this.make} ${this.model} (${this.year}) honks: Beep beep!`);
};


const car = new Car("Toyota", "Camry", 2024);

car.drive();
car.honk();

console.log(car instanceof Car);
console.log(car instanceof Vehicle);

console.log(
  Object.getPrototypeOf(Object.getPrototypeOf(car)) === Vehicle.prototype
);