/**
 * Exemple TypeScript pour le projet: spread-operator
 *
 * Démonstration de l'opérateur spread (...) en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Opérateur Spread");

// ============================================
// 1. SPREAD AVEC TABLEAUX
// ============================================

const numbers: number[] = [1, 2, 3];
const moreNumbers: number[] = [4, 5, 6];

console.log("\n=== 1. Spread avec tableaux ===");
console.log("Original:", numbers);
console.log("Expansion:", ...numbers);

// Fusion de tableaux
const combined: number[] = [...numbers, ...moreNumbers];
console.log("Fusion:", combined);

// ============================================
// 2. SPREAD AVEC OBJETS
// ============================================

const person = { name: "Alice", age: 25 };
const contact = { email: "alice@example.com", phone: "123456" };

console.log("\n=== 2. Spread avec objets ===");
const fullProfile = { ...person, ...contact };
console.log("Profil complet:", fullProfile);

// ============================================
// 3. COPIE ET MODIFICATION
// ============================================

const originalObj = { name: "Bob", score: 100 };
const modifiedObj = { ...originalObj, score: 150 };

console.log("\n=== 3. Copie et modification ===");
console.log("Original:", originalObj);
console.log("Modifié:", modifiedObj);

console.log("\n🎉 Exemples spread operator terminés!");
