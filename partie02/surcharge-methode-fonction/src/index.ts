/**
 * Exemple TypeScript pour le projet: surcharge-methode-fonction
 *
 * Démonstration de la surcharge de fonctions en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Surcharge de fonctions");

// ============================================
// 1. SURCHARGE DE FONCTION SIMPLE
// ============================================

function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  if (typeof value === "string") {
    return `Text: ${value}`;
  } else {
    return `Number: ${value}`;
  }
}

console.log("\n=== 1. Surcharge simple ===");
console.log(format("Hello"));
console.log(format(42));

// ============================================
// 2. SURCHARGE AVEC DIFFÉRENTS PARAMÈTRES
// ============================================

function combine(a: string, b: string): string;
function combine(a: number, b: number): number;
function combine(a: any, b: any): any {
  return a + b;
}

console.log("\n=== 2. Surcharge avec types différents ===");
console.log(combine("Hello", " World"));
console.log(combine(10, 20));

// ============================================
// 3. SURCHARGE AVEC PARAMÈTRES OPTIONNELS
// ============================================

function greet(name: string): string;
function greet(firstName: string, lastName: string): string;
function greet(firstName: string, lastName?: string): string {
  if (lastName) {
    return `Bonjour ${firstName} ${lastName}`;
  } else {
    return `Bonjour ${firstName}`;
  }
}

console.log("\n=== 3. Surcharge avec paramètres optionnels ===");
console.log(greet("Alice"));
console.log(greet("Bob", "Smith"));

console.log("\n🎉 Exemples surcharge de fonctions terminés!");
