/**
 * Exemple TypeScript pour le projet: map
 * 
 * Démonstration de la méthode Array.map() en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Array.map()");

// ============================================
// 1. MAP BASIQUE
// ============================================

const numbers: number[] = [1, 2, 3, 4, 5];
const doubled: number[] = numbers.map((n) => n * 2);

console.log("\n=== 1. Map basique ===");
console.log("Original:", numbers);
console.log("Doubled:", doubled);

// ============================================
// 2. MAP AVEC TRANSFORMATION DE TYPE
// ============================================

interface User {
    name: string;
    id: number;
}

const names: string[] = ["alice", "bob", "charlie"];
const users: User[] = names.map((name, index) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    id: index + 1
}));

console.log("\n=== 2. Transformation de type ===");
console.log("Names:", names);
console.log("Users:", users);

// ============================================
// 3. MAP AVEC OBJETS COMPLEXES
// ============================================

interface Product {
    name: string;
    price: number;
}

const products: Product[] = [
    { name: "Laptop", price: 999 },
    { name: "Book", price: 15 },
    { name: "Phone", price: 599 }
];

const formattedProducts: string[] = products.map(product => 
    `${product.name}: $${product.price}`
);

console.log("\n=== 3. Map avec objets complexes ===");
console.log("Formatted products:", formattedProducts);

console.log("\n🎉 Exemples Array.map() terminés!");
