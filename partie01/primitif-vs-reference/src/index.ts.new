/**
 * Exemple TypeScript pour le projet: primitif-vs-reference
 * 
 * Démonstration des types primitifs vs références en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Primitif vs Référence");

// ============================================
// 1. TYPES PRIMITIFS (PAR VALEUR)
// ============================================

let a: number = 10;
let b: number = a; // Copie de la valeur
b = 20;

console.log("\n=== 1. Types primitifs (par valeur) ===");
console.log(`a = ${a}`); // 10 (inchangé)
console.log(`b = ${b}`); // 20 (modifié)

// ============================================
// 2. TYPES RÉFÉRENCE (PAR RÉFÉRENCE)
// ============================================

const obj1 = { name: "Alice", age: 25 };
const obj2 = obj1; // Référence vers le même objet
obj2.age = 30;

console.log("\n=== 2. Types référence (par référence) ===");
console.log("obj1:", obj1); // { name: "Alice", age: 30 }
console.log("obj2:", obj2); // { name: "Alice", age: 30 }

// ============================================
// 3. COPIE PROFONDE VS COPIE SUPERFICIELLE
// ============================================

const original = { name: "Bob", hobbies: ["reading", "coding"] };
const shallowCopy = { ...original };
const deepCopy = JSON.parse(JSON.stringify(original));

shallowCopy.hobbies.push("gaming");

console.log("\n=== 3. Copie profonde vs superficielle ===");
console.log("Original:", original);
console.log("Shallow copy:", shallowCopy);
console.log("Deep copy:", deepCopy);

console.log("\n🎉 Exemples primitif vs référence terminés!");
