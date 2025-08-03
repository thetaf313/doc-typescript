/**
 * Exemple TypeScript pour le projet: short-init-constructeur
 * 
 * Démonstration des raccourcis d'initialisation de constructeur en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Raccourcis constructeur");

// ============================================
// 1. CONSTRUCTEUR TRADITIONNEL VS RACCOURCI
// ============================================

// Méthode traditionnelle (longue)
class UserTraditional {
    private id: number;
    private name: string;
    public email: string;

    constructor(id: number, name: string, email: string) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    getInfo(): string {
        return `${this.name} (${this.email})`;
    }
}

// Méthode raccourcie (courte)
class UserShort {
    constructor(
        private id: number,
        private name: string,
        public email: string
    ) {}

    getInfo(): string {
        return `${this.name} (${this.email})`;
    }
}

console.log("\n=== 1. Constructeur traditionnel vs raccourci ===");
const userTraditional = new UserTraditional(1, "Alice", "alice@example.com");
const userShort = new UserShort(2, "Bob", "bob@example.com");

console.log("User traditionnel:", userTraditional.getInfo());
console.log("User raccourci:", userShort.getInfo());
console.log("Email accessible:", userShort.email); // public

// ============================================
// 2. MÉLANGE PROPRIÉTÉS ET PARAMÈTRES
// ============================================

class Product {
    private createdAt: Date = new Date();
    
    constructor(
        public id: number,
        public name: string,
        private price: number,
        public category: string = "general" // Valeur par défaut
    ) {}

    getPrice(): number {
        return this.price;
    }

    setPrice(newPrice: number): void {
        if (newPrice > 0) {
            this.price = newPrice;
        }
    }

    getDetails(): string {
        return `${this.name} - ${this.price}€ (${this.category})`;
    }

    getAge(): number {
        return Date.now() - this.createdAt.getTime();
    }
}

console.log("\n=== 2. Mélange propriétés et paramètres ===");
const product1 = new Product(1, "Laptop", 999, "Electronics");
const product2 = new Product(2, "Book", 15); // category par défaut

console.log("Product 1:", product1.getDetails());
console.log("Product 2:", product2.getDetails());
console.log("Product 1 ID:", product1.id);        // public
console.log("Product 1 name:", product1.name);    // public
console.log("Product 1 price:", product1.getPrice()); // via méthode

// ============================================
// 3. HÉRITAGE AVEC RACCOURCIS CONSTRUCTEUR
// ============================================

class Vehicle {
    constructor(
        public brand: string,
        protected year: number,
        private vin: string
    ) {}

    getBasicInfo(): string {
        return `${this.brand} ${this.year}`;
    }
}

class Car extends Vehicle {
    constructor(
        brand: string,
        year: number,
        vin: string,
        public doors: number,
        private fuelType: string
    ) {
        super(brand, year, vin);
    }

    getCarInfo(): string {
        return `${this.getBasicInfo()} - ${this.doors} portes (${this.fuelType})`;
    }

    getFuelType(): string {
        return this.fuelType;
    }
}

console.log("\n=== 3. Héritage avec raccourcis constructeur ===");
const car = new Car("Toyota", 2023, "ABC123", 4, "Hybrid");

console.log("Car info:", car.getCarInfo());
console.log("Brand:", car.brand);           // public depuis Vehicle
console.log("Doors:", car.doors);           // public depuis Car
console.log("Fuel type:", car.getFuelType()); // private, accès via méthode

// Démonstration des différents niveaux d'accès
console.log("Basic info:", car.getBasicInfo()); // Méthode héritée

console.log("\n🎉 Exemples raccourcis constructeur terminés!");
