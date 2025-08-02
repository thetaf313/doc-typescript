/**
 * Exemple TypeScript pour le projet: boolean
 *
 * Démonstration du type boolean en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Boolean");

// ============================================
// 1. DÉCLARATION DE VARIABLES BOOLEAN
// ============================================

let isActive: boolean = true;
let isCompleted: boolean = false;

console.log("\n=== 1. Variables boolean ===");
console.log(`isActive: ${isActive}`);
console.log(`isCompleted: ${isCompleted}`);

// ============================================
// 2. FONCTIONS RETOURNANT BOOLEAN
// ============================================

function isAdult(age: number): boolean {
  return age >= 18;
}

function isEmpty(text: string): boolean {
  return text.length === 0;
}

console.log("\n=== 2. Fonctions boolean ===");
console.log(`Est adulte (25 ans): ${isAdult(25)}`);
console.log(`Est adulte (16 ans): ${isAdult(16)}`);
console.log(`Texte vide (""): ${isEmpty("")}`);
console.log(`Texte vide ("hello"): ${isEmpty("hello")}`);

// ============================================
// 3. OPÉRATIONS LOGIQUES
// ============================================

const hasAccount: boolean = true;
const isVerified: boolean = false;

console.log("\n=== 3. Opérations logiques ===");
console.log(`hasAccount && isVerified: ${hasAccount && isVerified}`);
console.log(`hasAccount || isVerified: ${hasAccount || isVerified}`);
console.log(`!isVerified: ${!isVerified}`);

console.log("\n🎉 Exemples boolean terminés!");
