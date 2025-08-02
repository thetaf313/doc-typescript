/**
 * Exemple TypeScript pour le projet: type-fonction
 *
 * Démonstration des types de fonctions en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types de fonctions");

// ============================================
// 1. DÉCLARATION DE TYPES DE FONCTIONS
// ============================================

type AddFunction = (a: number, b: number) => number;
type GreetFunction = (name: string) => string;

const add: AddFunction = (a, b) => a + b;
const greet: GreetFunction = (name) => `Bonjour ${name}!`;

console.log("\n=== 1. Types de fonctions ===");
console.log(`5 + 3 = ${add(5, 3)}`);
console.log(greet("Alice"));

// ============================================
// 2. FONCTIONS COMME PARAMÈTRES
// ============================================

function executeOperation(
  a: number,
  b: number,
  operation: (x: number, y: number) => number
): number {
  return operation(a, b);
}

const multiply = (x: number, y: number): number => x * y;

console.log("\n=== 2. Fonctions comme paramètres ===");
console.log(`Addition: ${executeOperation(4, 6, add)}`);
console.log(`Multiplication: ${executeOperation(4, 6, multiply)}`);

// ============================================
// 3. FONCTIONS RETOURNANT DES FONCTIONS
// ============================================

function createMultiplier(factor: number): (num: number) => number {
  return (num: number) => num * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log("\n=== 3. Fonctions retournant des fonctions ===");
console.log(`Double de 5: ${double(5)}`);
console.log(`Triple de 4: ${triple(4)}`);

console.log("\n🎉 Exemples types de fonctions terminés!");
