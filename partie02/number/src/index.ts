/**
 * Exemple TypeScript pour le projet: number
 *
 * Démonstration du type number en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Number");

// ============================================
// 1. DÉCLARATION DE VARIABLES NUMBER
// ============================================

const age: number = 25;
const price: number = 19.99;
const temperature: number = -5.5;

console.log("\n=== 1. Variables number ===");
console.log(`Age: ${age}`);
console.log(`Prix: ${price}€`);
console.log(`Température: ${temperature}°C`);

// ============================================
// 2. OPÉRATIONS MATHÉMATIQUES
// ============================================

const a: number = 10;
const b: number = 3;

console.log("\n=== 2. Opérations mathématiques ===");
console.log(`${a} + ${b} = ${a + b}`);
console.log(`${a} - ${b} = ${a - b}`);
console.log(`${a} * ${b} = ${a * b}`);
console.log(`${a} / ${b} = ${a / b}`);

// ============================================
// 3. MÉTHODES UTILES
// ============================================

const decimal: number = 3.14159;

console.log("\n=== 3. Méthodes utiles ===");
console.log(`Nombre original: ${decimal}`);
console.log(`Arrondi: ${Math.round(decimal)}`);
console.log(`2 décimales: ${decimal.toFixed(2)}`);
console.log(`Maximum(5, 8): ${Math.max(5, 8)}`);
console.log(`Racine de 16: ${Math.sqrt(16)}`);

console.log("\n🎉 Exemples number terminés!");
