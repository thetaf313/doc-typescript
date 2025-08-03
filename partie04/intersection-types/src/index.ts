/**
 * Exemple TypeScript pour le projet: intersection-types
 * 
 * Démonstration des types d'intersection en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types d'intersection");

// ============================================
// 1. INTERSECTION BASIQUE DE TYPES
// ============================================

type Name = {
    firstName: string;
    lastName: string;
};

type Age = {
    age: number;
};

type Contact = {
    email: string;
    phone?: string;
};

// Intersection - combine tous les types
type Person = Name & Age & Contact;

console.log("\n=== 1. Intersection basique ===");

const person: Person = {
    firstName: "Alice",
    lastName: "Johnson",
    age: 30,
    email: "alice@example.com",
    phone: "+33123456789"
};

console.log("Personne complète:", person);

// ============================================
// 2. INTERSECTION AVEC INTERFACES
// ============================================

interface Drivable {
    drive(): void;
    speed: number;
}

interface Flyable {
    fly(): void;
    altitude: number;
}

// Un véhicule qui peut rouler ET voler
type FlyingCar = Drivable & Flyable & {
    brand: string;
    model: string;
};

class SuperCar implements FlyingCar {
    brand: string;
    model: string;
    speed: number = 0;
    altitude: number = 0;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
    }

    drive(): void {
        this.speed = 120;
        console.log(`${this.brand} ${this.model} roule à ${this.speed} km/h`);
    }

    fly(): void {
        this.altitude = 1000;
        console.log(`${this.brand} ${this.model} vole à ${this.altitude}m d'altitude`);
    }
}

console.log("\n=== 2. Intersection avec interfaces ===");
const flyingCar = new SuperCar("Tesla", "Model F");
flyingCar.drive();
flyingCar.fly();

// ============================================
// 3. INTERSECTION DE FONCTIONS
// ============================================

type Logger = {
    log: (message: string) => void;
};

type ErrorHandler = {
    handleError: (error: Error) => void;
};

type Validator = {
    validate: (data: any) => boolean;
};

// Service qui combine plusieurs capacités
type DataService = Logger & ErrorHandler & Validator & {
    processData: (data: any) => any;
};

const dataService: DataService = {
    log: (message: string) => {
        console.log(`[LOG] ${message}`);
    },
    
    handleError: (error: Error) => {
        console.error(`[ERROR] ${error.message}`);
    },
    
    validate: (data: any) => {
        return data !== null && data !== undefined;
    },
    
    processData: (data: any) => {
        if (!dataService.validate(data)) {
            dataService.handleError(new Error("Données invalides"));
            return null;
        }
        
        dataService.log("Traitement des données en cours...");
        return { processed: true, data };
    }
};

console.log("\n=== 3. Intersection de fonctions ===");
const result1 = dataService.processData({ name: "test" });
console.log("Résultat 1:", result1);

const result2 = dataService.processData(null);
console.log("Résultat 2:", result2);

// ============================================
// 4. INTERSECTION AVEC TYPES CONDITIONNELS
// ============================================

type ApiResponse<T> = {
    data: T;
    status: number;
};

type WithTimestamp = {
    timestamp: Date;
};

type WithMetadata = {
    metadata: {
        version: string;
        source: string;
    };
};

// Response enrichie avec timestamp et metadata
type EnrichedResponse<T> = ApiResponse<T> & WithTimestamp & WithMetadata;

function createEnrichedResponse<T>(data: T): EnrichedResponse<T> {
    return {
        data,
        status: 200,
        timestamp: new Date(),
        metadata: {
            version: "1.0.0",
            source: "api-server"
        }
    };
}

console.log("\n=== 4. Intersection avec génériques ===");

const userResponse = createEnrichedResponse({
    id: 1,
    name: "Bob",
    email: "bob@example.com"
});

console.log("Response enrichie:", userResponse);

// ============================================
// 5. INTERSECTION VS UNION
// ============================================

// Union (OU) - peut être l'un OU l'autre
type StringOrNumber = string | number;

// Intersection (ET) - doit avoir les deux
type StringAndNumber = { str: string } & { num: number };

console.log("\n=== 5. Intersection vs Union ===");

// Union - peut être string OU number
const unionValue1: StringOrNumber = "hello";
const unionValue2: StringOrNumber = 42;

// Intersection - doit avoir str ET num
const intersectionValue: StringAndNumber = {
    str: "hello",
    num: 42
};

console.log("Union string:", unionValue1);
console.log("Union number:", unionValue2);
console.log("Intersection:", intersectionValue);

console.log("\n🎉 Exemples types d'intersection terminés!");

