/**
 * Exemple TypeScript pour le projet: heritage-entre-interfaces
 * 
 * Démonstration de l'héritage entre interfaces en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Héritage entre interfaces");

// ============================================
// 1. HÉRITAGE SIMPLE D'INTERFACES
// ============================================

interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    employeeId: number;
    department: string;
}

interface Manager extends Employee {
    teamSize: number;
    budget: number;
}

console.log("\n=== 1. Héritage simple d'interfaces ===");

const person: Person = {
    name: "Alice",
    age: 30
};

const employee: Employee = {
    name: "Bob",
    age: 28,
    employeeId: 123,
    department: "IT"
};

const manager: Manager = {
    name: "Charlie",
    age: 35,
    employeeId: 456,
    department: "Engineering",
    teamSize: 8,
    budget: 500000
};

console.log("Person:", person);
console.log("Employee:", employee);
console.log("Manager:", manager);

// ============================================
// 2. HÉRITAGE MULTIPLE
// ============================================

interface Flyable {
    fly(): string;
    maxAltitude: number;
}

interface Swimmable {
    swim(): string;
    maxDepth: number;
}

interface Duck extends Flyable, Swimmable {
    quack(): string;
}

const duck: Duck = {
    maxAltitude: 1000,
    maxDepth: 50,
    fly() {
        return "Flying gracefully";
    },
    swim() {
        return "Swimming on the lake";
    },
    quack() {
        return "Quack quack!";
    }
};

console.log("\n=== 2. Héritage multiple ===");
console.log("Duck flying:", duck.fly());
console.log("Duck swimming:", duck.swim());
console.log("Duck sound:", duck.quack());
console.log(`Max altitude: ${duck.maxAltitude}m, Max depth: ${duck.maxDepth}m`);

// ============================================
// 3. REDÉFINITION DE PROPRIÉTÉS
// ============================================

interface Vehicle {
    brand: string;
    year: number;
    start(): boolean;
}

interface Car extends Vehicle {
    doors: number;
    fuelType: "gasoline" | "diesel" | "electric";
}

interface ElectricCar extends Car {
    fuelType: "electric"; // Redéfinition plus spécifique
    batteryCapacity: number;
    range: number;
}

const electricCar: ElectricCar = {
    brand: "Tesla",
    year: 2023,
    doors: 4,
    fuelType: "electric",
    batteryCapacity: 75,
    range: 500,
    start() {
        console.log("Electric car started silently");
        return true;
    }
};

console.log("\n=== 3. Redéfinition de propriétés ===");
console.log("Electric car:", electricCar);
console.log("Starting car:", electricCar.start());

// Fonction utilisant l'interface de base
function displayVehicleInfo(vehicle: Vehicle): void {
    console.log(`${vehicle.brand} ${vehicle.year}`);
}

displayVehicleInfo(electricCar); // Polymorphisme

console.log("\n🎉 Exemples héritage entre interfaces terminés!");
