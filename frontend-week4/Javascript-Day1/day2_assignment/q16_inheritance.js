// Q16. Inheritance — Shape Calculator

// Topics: extends, super, Polymorphism, instanceof


// Problem Statement:

// Create a base class Shape with a name property and methods area() and perimeter() that throw "Not implemented". Extend with Circle, Rectangle, and Triangle. Write a printShapeReport(shapes) function.


// Input:

// const shapes = [

// new Circle(10),

// new Rectangle(5, 8),

// new Triangle(3, 4, 5),

// ];

// printShapeReport(shapes);


// Output:

// Shape Report:

// --------------------------

// Circle | Area: 314.16 | Perimeter: 62.83

// Rectangle | Area: 40.00 | Perimeter: 26.00

// Triangle | Area: 6.00 | Perimeter: 12.00

// --------------------------

// Total Area: 360.16


// Constraints:

// • Base Shape class with area() and perimeter() that throw Error("Not implemented")

// • Circle(radius), Rectangle(width, height), Triangle(a, b, c) — all extend Shape

// • Triangle area uses Heron’s formula

// • printShapeReport(shapes) — accepts an array, uses forEach, reduce, template literals

// • All numbers formatted to 2 decimal places

// • Validate that all inputs are positive numbers (throw Error otherwise)

class Shape {
  constructor(name) {
    this.name = name;
  }

  area() {
    throw new Error("Not implemented");
  }

  perimeter() {
    throw new Error("Not implemented");
  }
}


class Circle extends Shape {
  constructor(radius) {
    super("Circle");

    if (radius <= 0) throw new Error("Invalid radius");

    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }

  perimeter() {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");

    if (width <= 0 || height <= 0) {
      throw new Error("Invalid dimensions");
    }

    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

class Triangle extends Shape {
  constructor(a, b, c) {
    super("Triangle");

    if (a <= 0 || b <= 0 || c <= 0) {
      throw new Error("Invalid sides");
    }

    this.a = a;
    this.b = b;
    this.c = c;
  }


  area() {
    const s = (this.a + this.b + this.c) / 2;
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }

  perimeter() {
    return this.a + this.b + this.c;
  }
}

function printShapeReport(shapes) {
  console.log("Shape Report:");
  console.log("--------------------------");

  shapes.forEach(shape => {
    if (!(shape instanceof Shape)) {
      throw new Error("Invalid shape object");
    }

    const area = shape.area().toFixed(2);
    const perimeter = shape.perimeter().toFixed(2);

    console.log(`${shape.name} | Area: ${area} | Perimeter: ${perimeter}`);
  });

  console.log("--------------------------");

  const totalArea = shapes.reduce((sum, shape) => {
    return sum + shape.area();
  }, 0);

  console.log(`Total Area: ${totalArea.toFixed(2)}`);
}


const shapes = [

new Circle(10),

new Rectangle(5, 8),

new Triangle(3, 4, 5),

];

printShapeReport(shapes);