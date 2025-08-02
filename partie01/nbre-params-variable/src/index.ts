/**
 * Exemple TypeScript pour le projet: nbre-params-variable
 * 
 * Démonstration des paramètres variables (rest parameters) en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Paramètres variables");

// ============================================
// 1. FONCTION AVEC PARAMÈTRES VARIABLES
// ============================================

function sum(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log("\n=== 1. Fonction avec paramètres variables ===");
console.log(`sum(1, 2, 3): ${sum(1, 2, 3)}`);
console.log(`sum(10, 20): ${sum(10, 20)}`);
console.log(`sum(1, 2, 3, 4, 5): ${sum(1, 2, 3, 4, 5)}`);

// ============================================
// 2. MÉLANGE PARAMÈTRES FIXES ET VARIABLES
// ============================================

function greetAll(greeting: string, ...names: string[]): string {
    return `${greeting} ${names.join(", ")}!`;
}

console.log("\n=== 2. Paramètres fixes et variables ===");
console.log(greetAll("Bonjour", "Alice", "Bob"));
console.log(greetAll("Salut", "Charlie", "David", "Eve"));

// ============================================
// 3. AVEC TYPES UNION
// ============================================

function logValues(message: string, ...values: (string | number)[]): void {
    console.log(`${message}:`, values);
}

console.log("\n=== 3. Avec types union ===");
logValues("Données mixtes", "test", 42, "hello", 3.14);

console.log("\n🎉 Exemples paramètres variables terminés!");
