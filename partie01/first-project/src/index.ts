/**
 * Exemple TypeScript pour le projet: first-project
 *
 * Premier projet TypeScript - Les bases
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Premier projet");

// ============================================
// 1. VARIABLES AVEC TYPES
// ============================================

let name: string = "Alice";
let age: number = 25;
let isStudent: boolean = true;

console.log("\n=== 1. Variables typées ===");
console.log(`Nom: ${name}`);
console.log(`Âge: ${age}`);
console.log(`Étudiant: ${isStudent}`);

// ============================================
// 2. FONCTION SIMPLE
// ============================================

function greet(name: string): string {
  return `Bonjour ${name}!`;
}

console.log("\n=== 2. Fonction simple ===");
console.log(greet("TypeScript"));

// ============================================
// 3. OBJET AVEC TYPES
// ============================================

const person: { name: string; age: number } = {
  name: "Bob",
  age: 30,
};

console.log("\n=== 3. Objet typé ===");
console.log("Personne:", person);

console.log("\n🎉 Premier projet TypeScript terminé!");
