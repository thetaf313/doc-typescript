/**
 * Exemple TypeScript pour le projet: fn-avec-retour
 *
 * Démonstration des fonctions avec retour en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Fonctions avec retour");

// ============================================
// 1. FONCTIONS RETOURNANT DES TYPES SIMPLES
// ============================================

function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string): string {
  return `Bonjour ${name}!`;
}

function isEven(num: number): boolean {
  return num % 2 === 0;
}

console.log("\n=== 1. Types de retour simples ===");
console.log(`5 + 3 = ${add(5, 3)}`);
console.log(greet("Alice"));
console.log(`4 est pair: ${isEven(4)}`);

// ============================================
// 2. FONCTIONS RETOURNANT DES OBJETS
// ============================================

function createUser(name: string, age: number): { name: string; age: number } {
  return { name, age };
}

function getCoordinates(): { x: number; y: number } {
  return { x: 10, y: 20 };
}

console.log("\n=== 2. Retour d'objets ===");
console.log("Utilisateur:", createUser("Bob", 25));
console.log("Coordonnées:", getCoordinates());

// ============================================
// 3. FONCTIONS AVEC RETOUR CONDITIONNEL
// ============================================

function divide(a: number, b: number): number | string {
  if (b === 0) {
    return "Division par zéro impossible";
  }
  return a / b;
}

console.log("\n=== 3. Retour conditionnel ===");
console.log(`10 / 2 = ${divide(10, 2)}`);
console.log(`10 / 0 = ${divide(10, 0)}`);

console.log("\n🎉 Exemples fonctions avec retour terminés!");
