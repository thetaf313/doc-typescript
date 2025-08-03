/**
 * Exemple TypeScript pour le projet: interface-et-classe-abstraite
 *
 * Démonstration des interfaces et classes abstraites en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log(
  "🎯 Démarrage du projet TypeScript - Interface et classe abstraite"
);

// ============================================
// 1. CLASSE ABSTRAITE BASIQUE
// ============================================

abstract class Shape {
  constructor(protected name: string) {}

  // Méthode concrète (implémentée)
  getName(): string {
    return this.name;
  }

  // Méthode abstraite (doit être implémentée par les classes filles)
  abstract getArea(): number;
  abstract getPerimeter(): number;

  // Méthode concrète utilisant les méthodes abstraites
  getDescription(): string {
    return `${
      this.name
    }: Area=${this.getArea()}, Perimeter=${this.getPerimeter()}`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super("Circle");
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super("Rectangle");
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

console.log("\n=== 1. Classe abstraite basique ===");
const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);

console.log(circle.getDescription());
console.log(rectangle.getDescription());

// ============================================
// 2. INTERFACE VS CLASSE ABSTRAITE
// ============================================

// Interface - définit uniquement le contrat
interface Drawable {
  draw(): string;
  color: string;
}

// Classe abstraite - peut avoir implémentation partielle
abstract class Graphic implements Drawable {
  constructor(public color: string) {}

  // Méthode concrète commune
  setColor(newColor: string): void {
    this.color = newColor;
  }

  // Méthode abstraite à implémenter
  abstract draw(): string;

  // Méthode concrète utilisant draw()
  render(): string {
    return `Rendering ${this.color} graphic: ${this.draw()}`;
  }
}

class Line extends Graphic {
  constructor(color: string, private length: number) {
    super(color);
  }

  draw(): string {
    return `Line of ${this.length} units`;
  }
}

class Square extends Graphic {
  constructor(color: string, private size: number) {
    super(color);
  }

  draw(): string {
    return `Square ${this.size}x${this.size}`;
  }
}

console.log("\n=== 2. Interface vs classe abstraite ===");
const line = new Line("red", 10);
const square = new Square("blue", 8);

console.log(line.render());
console.log(square.render());

line.setColor("green");
console.log("After color change:", line.render());

// ============================================
// 3. CLASSE ABSTRAITE AVEC CONSTRUCTEUR
// ============================================

abstract class Database {
  protected connected: boolean = false;

  constructor(protected connectionString: string) {
    console.log(`Database initialized with: ${connectionString}`);
  }

  // Méthode concrète
  connect(): void {
    this.connected = true;
    console.log("Database connected");
  }

  disconnect(): void {
    this.connected = false;
    console.log("Database disconnected");
  }

  // Méthodes abstraites
  abstract save(data: any): Promise<boolean>;
  abstract find(id: string): Promise<any>;

  // Méthode concrète utilisant les abstraites
  async saveAndLog(data: any): Promise<void> {
    const success = await this.save(data);
    console.log(success ? "Save successful" : "Save failed");
  }
}

class MySQLDatabase extends Database {
  constructor(host: string, database: string) {
    super(`mysql://${host}/${database}`);
  }

  async save(data: any): Promise<boolean> {
    console.log("Saving to MySQL:", data);
    return true; // Simulation
  }

  async find(id: string): Promise<any> {
    console.log("Finding in MySQL:", id);
    return { id, data: "MySQL data" }; // Simulation
  }
}

class MongoDatabase extends Database {
  constructor(host: string, database: string) {
    super(`mongodb://${host}/${database}`);
  }

  async save(data: any): Promise<boolean> {
    console.log("Saving to MongoDB:", data);
    return true; // Simulation
  }

  async find(id: string): Promise<any> {
    console.log("Finding in MongoDB:", id);
    return { id, data: "MongoDB data" }; // Simulation
  }
}

console.log("\n=== 3. Classe abstraite avec constructeur ===");
async function testDatabases() {
  const mysql = new MySQLDatabase("localhost", "myapp");
  const mongo = new MongoDatabase("localhost", "myapp");

  mysql.connect();
  await mysql.saveAndLog({ name: "Alice", age: 25 });

  mongo.connect();
  const result = await mongo.find("123");
  console.log("Found:", result);
}

testDatabases();

console.log("\n🎉 Exemples interface et classe abstraite terminés!");
