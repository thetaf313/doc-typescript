/**
 * Exemple TypeScript pour le projet: fn-sans-retour-void-undefined
 *
 * Démonstration des fonctions void et undefined en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Fonctions void/undefined");

// ============================================
// 1. FONCTIONS VOID
// ============================================

function sayHello(): void {
  console.log("Hello World!");
}

function logMessage(message: string): void {
  console.log(`Message: ${message}`);
}

console.log("\n=== 1. Fonctions void ===");
sayHello();
logMessage("Ceci est un test");

// ============================================
// 2. FONCTIONS UNDEFINED
// ============================================

function doSomething(): undefined {
  console.log("Doing something...");
  return undefined;
}

function maybeReturn(condition: boolean): string | undefined {
  if (condition) {
    return "Valeur retournée";
  }
  return undefined;
}

console.log("\n=== 2. Fonctions undefined ===");
const result1 = doSomething();
console.log(`Résultat: ${result1}`);

const result2 = maybeReturn(true);
const result3 = maybeReturn(false);
console.log(`Avec condition vraie: ${result2}`);
console.log(`Avec condition fausse: ${result3}`);

// ============================================
// 3. DIFFÉRENCE VOID VS UNDEFINED
// ============================================

function voidFunction(): void {
  // Ne retourne rien explicitement
}

function undefinedFunction(): undefined {
  return undefined; // Retourne explicitement undefined
}

console.log("\n=== 3. Différences ===");
console.log("Fonction void exécutée");
voidFunction();
console.log("Fonction undefined exécutée");
const undefinedResult = undefinedFunction();
console.log(`Résultat undefined: ${undefinedResult}`);

console.log("\n🎉 Exemples void/undefined terminés!");
