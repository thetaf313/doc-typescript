/**
 * Exemple TypeScript pour le projet: override
 * 
 * Démonstration du mot-clé override en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Mot-clé override");

// ============================================
// 1. OVERRIDE BASIQUE
// ============================================

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    makeSound(): string {
        return "Some generic animal sound";
    }

    move(): string {
        return "Animal is moving";
    }

    getInfo(): string {
        return `${this.name}: ${this.makeSound()}`;
    }
}

class Dog extends Animal {
    breed: string;

    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }

    // Override explicite avec le mot-clé override
    override makeSound(): string {
        return "Woof! Woof!";
    }

    override move(): string {
        return "Running on four legs";
    }

    // Méthode supplémentaire spécifique au chien
    bark(): string {
        return "The dog is barking loudly!";
    }
}

class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }

    override makeSound(): string {
        return "Meow!";
    }

    override move(): string {
        return "Sneaking silently";
    }

    purr(): string {
        return "The cat is purring contentedly";
    }
}

console.log("\n=== 1. Override basique ===");
const dog = new Dog("Rex", "Golden Retriever");
const cat = new Cat("Whiskers");

console.log("Dog info:", dog.getInfo());
console.log("Dog move:", dog.move());
console.log("Dog bark:", dog.bark());

console.log("Cat info:", cat.getInfo());
console.log("Cat move:", cat.move());
console.log("Cat purr:", cat.purr());

// ============================================
// 2. OVERRIDE AVEC SUPER
// ============================================

class Vehicle {
    protected brand: string;
    protected year: number;

    constructor(brand: string, year: number) {
        this.brand = brand;
        this.year = year;
    }

    start(): string {
        return "Vehicle is starting...";
    }

    getDetails(): string {
        return `${this.brand} ${this.year}`;
    }
}

class ElectricCar extends Vehicle {
    private batteryLevel: number;

    constructor(brand: string, year: number, batteryLevel: number) {
        super(brand, year);
        this.batteryLevel = batteryLevel;
    }

    override start(): string {
        if (this.batteryLevel > 10) {
            return `${super.start()} Electric motor activated silently.`;
        } else {
            return "Cannot start: Battery too low!";
        }
    }

    override getDetails(): string {
        return `${super.getDetails()} - Electric (Battery: ${this.batteryLevel}%)`;
    }

    charge(): string {
        this.batteryLevel = Math.min(100, this.batteryLevel + 20);
        return `Charging... Battery now at ${this.batteryLevel}%`;
    }
}

console.log("\n=== 2. Override avec super ===");
const tesla = new ElectricCar("Tesla", 2023, 15);

console.log("Car details:", tesla.getDetails());
console.log("Starting car:", tesla.start());
console.log("Charging:", tesla.charge());
console.log("Starting after charge:", tesla.start());

// ============================================
// 3. POLYMORPHISME AVEC OVERRIDE
// ============================================

abstract class Shape {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract calculateArea(): number;

    // Méthode qui peut être overridée
    describe(): string {
        return `This is a ${this.name} with area ${this.calculateArea()}`;
    }
}

class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super("Circle");
        this.radius = radius;
    }

    override calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }

    override describe(): string {
        return `${super.describe()} and radius ${this.radius}`;
    }
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }

    override calculateArea(): number {
        return this.width * this.height;
    }

    override describe(): string {
        return `${super.describe()} (${this.width}x${this.height})`;
    }
}

console.log("\n=== 3. Polymorphisme avec override ===");
const shapes: Shape[] = [
    new Circle(5),
    new Rectangle(4, 6)
];

shapes.forEach((shape, index) => {
    console.log(`Shape ${index + 1}: ${shape.describe()}`);
});

console.log("\n🎉 Exemples mot-clé override terminés!");
