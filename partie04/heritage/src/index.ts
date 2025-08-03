/**
 * Exemple TypeScript pour le projet: heritage
 * 
 * Démonstration de l'héritage de classes en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Héritage");

// ============================================
// 1. HÉRITAGE BASIQUE
// ============================================

class Animal {
    protected name: string;
    protected age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    makeSound(): void {
        console.log(`${this.name} fait du bruit`);
    }

    getInfo(): string {
        return `${this.name} a ${this.age} ans`;
    }
}

class Dog extends Animal {
    private breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age); // Appel du constructeur parent
        this.breed = breed;
    }

    // Override - redéfinition de méthode
    makeSound(): void {
        console.log(`${this.name} aboie: Woof! Woof!`);
    }

    // Nouvelle méthode spécifique au chien
    fetch(): void {
        console.log(`${this.name} rapporte la balle`);
    }

    getBreed(): string {
        return this.breed;
    }
}

class Cat extends Animal {
    private indoorOnly: boolean;

    constructor(name: string, age: number, indoorOnly: boolean = false) {
        super(name, age);
        this.indoorOnly = indoorOnly;
    }

    makeSound(): void {
        console.log(`${this.name} miaule: Meow!`);
    }

    climb(): void {
        console.log(`${this.name} grimpe sur le canapé`);
    }

    isIndoor(): boolean {
        return this.indoorOnly;
    }
}

console.log("\n=== 1. Héritage basique ===");

const dog = new Dog("Rex", 5, "Labrador");
const cat = new Cat("Minou", 3, true);

console.log(dog.getInfo());
dog.makeSound();
dog.fetch();
console.log("Race:", dog.getBreed());

console.log(cat.getInfo());
cat.makeSound();
cat.climb();
console.log("Chat d'intérieur:", cat.isIndoor());

// ============================================
// 2. HÉRITAGE AVEC CLASSES ABSTRAITES
// ============================================

abstract class Vehicle {
    protected brand: string;
    protected year: number;

    constructor(brand: string, year: number) {
        this.brand = brand;
        this.year = year;
    }

    // Méthode concrète
    getDetails(): string {
        return `${this.brand} ${this.year}`;
    }

    // Méthode abstraite - doit être implémentée par les sous-classes
    abstract start(): void;
    abstract getMaxSpeed(): number;
}

class Car extends Vehicle {
    private numberOfDoors: number;

    constructor(brand: string, year: number, numberOfDoors: number) {
        super(brand, year);
        this.numberOfDoors = numberOfDoors;
    }

    start(): void {
        console.log(`${this.getDetails()} démarre avec le moteur`);
    }

    getMaxSpeed(): number {
        return 200; // km/h
    }

    getDoors(): number {
        return this.numberOfDoors;
    }
}

class Bicycle extends Vehicle {
    private gears: number;

    constructor(brand: string, year: number, gears: number) {
        super(brand, year);
        this.gears = gears;
    }

    start(): void {
        console.log(`${this.getDetails()} démarre en pédalant`);
    }

    getMaxSpeed(): number {
        return 40; // km/h
    }

    getGears(): number {
        return this.gears;
    }
}

console.log("\n=== 2. Classes abstraites ===");

const car = new Car("Toyota", 2023, 4);
const bike = new Bicycle("Trek", 2022, 21);

car.start();
console.log("Vitesse max voiture:", car.getMaxSpeed(), "km/h");
console.log("Portes:", car.getDoors());

bike.start();
console.log("Vitesse max vélo:", bike.getMaxSpeed(), "km/h");
console.log("Vitesses:", bike.getGears());

// ============================================
// 3. HÉRITAGE MULTIPLE AVEC INTERFACES
// ============================================

interface Flyable {
    fly(): void;
    altitude: number;
}

interface Swimmable {
    swim(): void;
    depth: number;
}

// Une classe peut hériter d'une classe ET implémenter plusieurs interfaces
class Duck extends Animal implements Flyable, Swimmable {
    altitude: number = 0;
    depth: number = 0;

    constructor(name: string, age: number) {
        super(name, age);
    }

    makeSound(): void {
        console.log(`${this.name} fait: Coin coin!`);
    }

    fly(): void {
        this.altitude = 50;
        console.log(`${this.name} vole à ${this.altitude}m d'altitude`);
    }

    swim(): void {
        this.depth = 2;
        console.log(`${this.name} nage à ${this.depth}m de profondeur`);
    }

    // Méthode spécifique
    waddle(): void {
        console.log(`${this.name} se dandine sur la terre`);
    }
}

console.log("\n=== 3. Héritage multiple avec interfaces ===");

const duck = new Duck("Donald", 2);
console.log(duck.getInfo());
duck.makeSound();
duck.fly();
duck.swim();
duck.waddle();

// ============================================
// 4. POLYMORPHISME
// ============================================

// Fonction qui accepte n'importe quel Animal
function makeAllSounds(animals: Animal[]): void {
    console.log("\n=== 4. Polymorphisme ===");
    animals.forEach(animal => {
        console.log(animal.getInfo());
        animal.makeSound(); // Méthode redéfinie dans chaque sous-classe
    });
}

const animals: Animal[] = [
    new Dog("Buddy", 4, "Golden Retriever"),
    new Cat("Whiskers", 2, false),
    new Duck("Daffy", 1)
];

makeAllSounds(animals);

// ============================================
// 5. SUPER ET EXTENSION DE MÉTHODES
// ============================================

class ElectricCar extends Car {
    private batteryLevel: number;

    constructor(brand: string, year: number, numberOfDoors: number, batteryLevel: number) {
        super(brand, year, numberOfDoors);
        this.batteryLevel = batteryLevel;
    }

    // Extension de la méthode getDetails()
    getDetails(): string {
        const baseDetails = super.getDetails(); // Appel méthode parent
        return `${baseDetails} (Électrique - Batterie: ${this.batteryLevel}%)`;
    }

    start(): void {
        if (this.batteryLevel > 10) {
            console.log(`${this.getDetails()} démarre silencieusement`);
        } else {
            console.log(`${this.getDetails()} - Batterie faible, impossible de démarrer`);
        }
    }

    charge(): void {
        this.batteryLevel = 100;
        console.log("Voiture rechargée à 100%");
    }

    getBatteryLevel(): number {
        return this.batteryLevel;
    }
}

console.log("\n=== 5. Extension avec super ===");

const electricCar = new ElectricCar("Tesla", 2024, 4, 85);
console.log("Détails:", electricCar.getDetails());
electricCar.start();

// Test avec batterie faible
const lowBatteryCar = new ElectricCar("Nissan", 2023, 4, 5);
lowBatteryCar.start();
lowBatteryCar.charge();
lowBatteryCar.start();

console.log("\n🎉 Exemples héritage terminés!");

