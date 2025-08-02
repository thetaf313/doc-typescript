/**
 * Exemple TypeScript pour le projet: find
 *
 * Démonstration de la méthode find en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Méthode find");

// ============================================
// 1. FIND AVEC TABLEAUX SIMPLES
// ============================================

const numbers: number[] = [1, 2, 3, 4, 5, 6];
const names: string[] = ["Alice", "Bob", "Charlie", "Diana"];

console.log("\n=== 1. Find avec tableaux simples ===");
const evenNumber = numbers.find((num) => num % 2 === 0);
const longName = names.find((name) => name.length > 5);

console.log(`Premier nombre pair: ${evenNumber}`);
console.log(`Premier nom long: ${longName}`);

// ============================================
// 2. FIND AVEC OBJETS
// ============================================

interface User {
  id: number;
  name: string;
  age: number;
  active: boolean;
}

const users: User[] = [
  { id: 1, name: "Alice", age: 25, active: true },
  { id: 2, name: "Bob", age: 30, active: false },
  { id: 3, name: "Charlie", age: 35, active: true },
];

console.log("\n=== 2. Find avec objets ===");
const activeUser = users.find((user) => user.active);
const userById = users.find((user) => user.id === 2);
const adultUser = users.find((user) => user.age >= 30);

console.log("Premier utilisateur actif:", activeUser);
console.log("Utilisateur avec ID 2:", userById);
console.log("Premier utilisateur adulte:", adultUser);

// ============================================
// 3. FIND AVEC VÉRIFICATION DE TYPE
// ============================================

const foundUser = users.find((user) => user.name === "Alice");

if (foundUser) {
  console.log("\n=== 3. Utilisateur trouvé ===");
  console.log(`Nom: ${foundUser.name}, Âge: ${foundUser.age}`);
} else {
  console.log("Utilisateur non trouvé");
}

const notFound = users.find((user) => user.name === "Eve");
console.log(`Recherche "Eve": ${notFound || "Non trouvé"}`);

console.log("\n🎉 Exemples méthode find terminés!");
