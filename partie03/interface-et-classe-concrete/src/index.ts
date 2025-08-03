/**
 * Exemple TypeScript pour le projet: interface-et-classe-concrete
 *
 * Démonstration des interfaces et classes concrètes en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Interface et classe concrète");

// ============================================
// 1. INTERFACE ET IMPLÉMENTATION
// ============================================

interface Animal {
  name: string;
  makeSound(): string;
  move(): string;
}

class Dog implements Animal {
  constructor(public name: string) {}

  makeSound(): string {
    return "Woof!";
  }

  move(): string {
    return "Running on four legs";
  }
}

class Bird implements Animal {
  constructor(public name: string) {}

  makeSound(): string {
    return "Tweet!";
  }

  move(): string {
    return "Flying with wings";
  }
}

console.log("\n=== 1. Interface et implémentation ===");
const dog = new Dog("Rex");
const bird = new Bird("Tweety");

console.log(`${dog.name}: ${dog.makeSound()} - ${dog.move()}`);
console.log(`${bird.name}: ${bird.makeSound()} - ${bird.move()}`);

// ============================================
// 2. INTERFACE AVEC PROPRIÉTÉS ET MÉTHODES
// ============================================

interface Vehicle {
  brand: string;
  year: number;
  start(): boolean;
  getInfo(): string;
}

class Car implements Vehicle {
  constructor(
    public brand: string,
    public year: number,
    private isRunning: boolean = false
  ) {}

  start(): boolean {
    this.isRunning = true;
    return this.isRunning;
  }

  getInfo(): string {
    return `${this.brand} ${this.year} - ${
      this.isRunning ? "Started" : "Stopped"
    }`;
  }
}

console.log("\n=== 2. Interface avec propriétés et méthodes ===");
const car = new Car("Toyota", 2023);
console.log("Before start:", car.getInfo());
car.start();
console.log("After start:", car.getInfo());

// ============================================
// 3. MULTIPLE INTERFACES
// ============================================

interface Flyable {
  fly(): string;
}

interface Swimmable {
  swim(): string;
}

class Duck implements Animal, Flyable, Swimmable {
  constructor(public name: string) {}

  makeSound(): string {
    return "Quack!";
  }

  move(): string {
    return "Walking on webbed feet";
  }

  fly(): string {
    return "Flying low over water";
  }

  swim(): string {
    return "Swimming gracefully";
  }
}

console.log("\n=== 3. Multiple interfaces ===");
const duck = new Duck("Donald");
console.log(`${duck.name}: ${duck.makeSound()}`);
console.log(`Movement: ${duck.move()}`);
console.log(`Flying: ${duck.fly()}`);
console.log(`Swimming: ${duck.swim()}`);

console.log("\n🎉 Exemples interface et classe concrète terminés!");
