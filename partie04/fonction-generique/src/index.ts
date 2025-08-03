/**
 * Exemple TypeScript pour le projet: fonction-generique
 *
 * Démonstration des fonctions génériques en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Fonctions génériques");

// ============================================
// 1. FONCTION GÉNÉRIQUE BASIQUE
// ============================================

// Fonction générique simple
function identity<T>(arg: T): T {
  return arg;
}

// Fonction générique pour créer un tableau
function createArray<T>(length: number, value: T): T[] {
  return Array(length).fill(value);
}

console.log("\n=== 1. Fonctions génériques basiques ===");
console.log("Identity string:", identity<string>("Hello"));
console.log("Identity number:", identity<number>(42));
console.log("Identity boolean:", identity<boolean>(true));

// TypeScript peut inférer le type
console.log("Identity inféré:", identity("TypeScript"));

console.log("Tableau de strings:", createArray(3, "test"));
console.log("Tableau de numbers:", createArray(4, 0));

// ============================================
// 2. FONCTION GÉNÉRIQUE AVEC CONTRAINTES
// ============================================

// Contrainte: T doit avoir une propriété 'length'
function getLength<T extends { length: number }>(arg: T): number {
  return arg.length;
}

// Contrainte: T doit être un type avec certaines propriétés
interface Identifiable {
  id: number;
}

function findById<T extends Identifiable>(
  items: T[],
  id: number
): T | undefined {
  return items.find((item) => item.id === id);
}

console.log("\n=== 2. Fonctions avec contraintes ===");
console.log("Longueur string:", getLength("Hello World"));
console.log("Longueur array:", getLength([1, 2, 3, 4, 5]));

const users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

const products = [
  { id: 101, title: "Laptop", price: 999 },
  { id: 102, title: "Mouse", price: 25 },
];

console.log("Utilisateur trouvé:", findById(users, 1));
console.log("Produit trouvé:", findById(products, 102));

// ============================================
// 3. FONCTION GÉNÉRIQUE AVEC PLUSIEURS TYPES
// ============================================

// Fonction avec deux paramètres de types différents
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

// Fonction de mapping générique
function mapArray<T, U>(array: T[], mapper: (item: T) => U): U[] {
  return array.map(mapper);
}

// Fonction de filtrage générique
function filterArray<T>(array: T[], predicate: (item: T) => boolean): T[] {
  return array.filter(predicate);
}

console.log("\n=== 3. Fonctions avec plusieurs types ===");
console.log("Paire string-number:", pair("age", 25));
console.log("Paire boolean-string:", pair(true, "success"));

const numbers = [1, 2, 3, 4, 5];
const strings = mapArray(numbers, (n) => `Number: ${n}`);
console.log("Mapping numbers to strings:", strings);

const evenNumbers = filterArray(numbers, (n) => n % 2 === 0);
console.log("Nombres pairs:", evenNumbers);

// ============================================
// 4. FONCTION GÉNÉRIQUE AVEC VALEURS PAR DÉFAUT
// ============================================

// Type générique avec valeur par défaut
function createResponse<T = string>(
  data: T,
  success: boolean = true
): {
  data: T;
  success: boolean;
  timestamp: Date;
} {
  return {
    data,
    success,
    timestamp: new Date(),
  };
}

console.log("\n=== 4. Types génériques avec défauts ===");
console.log("Response string:", createResponse("Hello"));
console.log("Response number:", createResponse<number>(42));
console.log(
  "Response object:",
  createResponse({ message: "Success", code: 200 })
);

console.log("\n🎉 Exemples fonctions génériques terminés!");
