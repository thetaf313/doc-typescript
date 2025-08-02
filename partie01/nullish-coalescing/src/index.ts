/**
 * Exemple TypeScript pour le projet: nullish-coalescing
 * 
 * Démonstration de l'opérateur nullish coalescing (??) en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Nullish Coalescing");

// ============================================
// 1. OPÉRATEUR NULLISH COALESCING (??)
// ============================================

function getUsername(username?: string | null): string {
    return username ?? "Utilisateur anonyme";
}

console.log("\n=== 1. Opérateur nullish coalescing (??) ===");
console.log(`Username: ${getUsername("Alice")}`);
console.log(`Username null: ${getUsername(null)}`);
console.log(`Username undefined: ${getUsername(undefined)}`);

// ============================================
// 2. DIFFÉRENCE AVEC || (OR)
// ============================================

const config = {
    timeout: 0,
    retries: null,
    debug: false
};

console.log("\n=== 2. Différence avec || (OR) ===");
console.log(`Avec ||: ${config.timeout || 5000}`);
console.log(`Avec ??: ${config.timeout ?? 5000}`);
console.log(`Retries avec ??: ${config.retries ?? 3}`);

// ============================================
// 3. ASSIGNMENT NULLISH COALESCING (??=)
// ============================================

let settings: { theme?: string; lang?: string } = {};

console.log("\n=== 3. Assignment nullish coalescing (??=) ===");
settings.theme ??= "dark";
settings.lang ??= "fr";
console.log("Settings:", settings);

console.log("\n🎉 Exemples nullish coalescing terminés!");
