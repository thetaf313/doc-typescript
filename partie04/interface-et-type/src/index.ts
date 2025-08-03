/**
 * Exemple TypeScript pour le projet: interface-et-type
 * 
 * Démonstration des différences entre interface et type en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Interface vs Type");

// ============================================
// 1. INTERFACE - DÉFINITION D'OBJETS
// ============================================

interface User {
    id: number;
    name: string;
    email: string;
}

// Extension d'interface
interface AdminUser extends User {
    role: string;
    permissions: string[];
}

// Fusion de déclaration (declaration merging) - uniquement pour les interfaces
interface User {
    createdAt: Date; // Ajoute une propriété à l'interface existante
}

console.log("\n=== 1. Interfaces ===");

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    createdAt: new Date()
};

const admin: AdminUser = {
    id: 2,
    name: "Bob",
    email: "bob@admin.com",
    createdAt: new Date(),
    role: "admin",
    permissions: ["read", "write", "delete"]
};

console.log("Utilisateur:", user);
console.log("Administrateur:", admin);

// ============================================
// 2. TYPE ALIAS - DÉFINITIONS PLUS FLEXIBLES
// ============================================

// Type alias pour des types primitifs
type ID = string | number;
type Status = "pending" | "approved" | "rejected";

// Type alias pour des objets
type Product = {
    id: ID;
    name: string;
    price: number;
    status: Status;
};

// Type alias avec union
type ApiResponse<T> = {
    data: T;
    success: true;
} | {
    error: string;
    success: false;
};

console.log("\n=== 2. Types alias ===");

const product: Product = {
    id: "PROD-001",
    name: "Laptop",
    price: 999,
    status: "approved"
};

const successResponse: ApiResponse<Product> = {
    data: product,
    success: true
};

const errorResponse: ApiResponse<Product> = {
    error: "Product not found",
    success: false
};

console.log("Produit:", product);
console.log("Réponse succès:", successResponse);
console.log("Réponse erreur:", errorResponse);

// ============================================
// 3. DIFFÉRENCES PRATIQUES
// ============================================

// Interface peut être implémentée par une classe
interface Flyable {
    fly(): void;
    altitude: number;
}

class Bird implements Flyable {
    altitude: number = 0;
    
    fly(): void {
        this.altitude += 100;
        console.log(`L'oiseau vole à ${this.altitude}m d'altitude`);
    }
}

// Type alias pour des fonctions
type Calculator = (a: number, b: number) => number;
type EventHandler<T> = (event: T) => void;

const add: Calculator = (a, b) => a + b;
const subtract: Calculator = (a, b) => a - b;

const handleClick: EventHandler<{ x: number; y: number }> = (event) => {
    console.log(`Click à la position (${event.x}, ${event.y})`);
};

console.log("\n=== 3. Différences pratiques ===");

const bird = new Bird();
bird.fly();
bird.fly();

console.log("Addition 5 + 3 =", add(5, 3));
console.log("Soustraction 10 - 4 =", subtract(10, 4));

handleClick({ x: 100, y: 200 });

// ============================================
// 4. QUAND UTILISER INTERFACE VS TYPE
// ============================================

console.log("\n=== 4. Guide d'utilisation ===");
console.log("📋 Interface - Utilisez pour :");
console.log("  • Définir la forme d'objets/classes");
console.log("  • Quand vous pourriez avoir besoin d'étendre");
console.log("  • APIs publiques (la fusion de déclaration peut être utile)");

console.log("\n📋 Type - Utilisez pour :");
console.log("  • Types unions et intersections complexes");
console.log("  • Types primitifs et alias");
console.log("  • Types de fonctions");
console.log("  • Types calculés et mappés");

// Exemple complexe avec type
type DatabaseEntity = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
};

type UserEntity = DatabaseEntity & {
    name: string;
    email: string;
};

type ProductEntity = DatabaseEntity & {
    name: string;
    price: number;
};

const userEntity: UserEntity = {
    id: "user_123",
    name: "Charlie",
    email: "charlie@example.com",
    createdAt: new Date(),
    updatedAt: new Date()
};

console.log("\nEntité utilisateur:", userEntity);

console.log("\n🎉 Exemples interface vs type terminés!");

