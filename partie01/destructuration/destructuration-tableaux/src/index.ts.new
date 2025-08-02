/**
 * Exemple TypeScript pour le projet: destructuration-tableaux
 * 
 * Démonstration de la destructuration de tableaux en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Destructuration de tableaux");

// ============================================
// 1. DESTRUCTURATION BASIQUE
// ============================================

const colors: string[] = ["rouge", "vert", "bleu", "jaune"];

console.log("\n=== 1. Destructuration basique ===");
const [first, second] = colors;
console.log(`Premier: ${first}, Deuxième: ${second}`);

// ============================================
// 2. SAUT D'ÉLÉMENTS ET RESTE
// ============================================

const [, , third, ...rest] = colors;

console.log("\n=== 2. Saut d'éléments et reste ===");
console.log(`Troisième: ${third}`);
console.log(`Reste: ${rest}`);

// ============================================
// 3. VALEURS PAR DÉFAUT
// ============================================

const fruits: string[] = ["pomme"];
const [fruit1, fruit2 = "orange"] = fruits;

console.log("\n=== 3. Valeurs par défaut ===");
console.log(`Fruit 1: ${fruit1}`);
console.log(`Fruit 2: ${fruit2}`);

console.log("\n🎉 Exemples destructuration de tableaux terminés!");
