/**
 * Exemple TypeScript pour le projet: destructuration-objets
 *
 * Démonstration de la destructuration d'objets en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Destructuration d'objets");

// ============================================
// 1. DESTRUCTURATION BASIQUE
// ============================================

const user = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  age: 25,
};

console.log("\n=== 1. Destructuration basique ===");
const { id, age } = user;
console.log(`ID: ${id}, Âge: ${age}`);

// ============================================
// 2. RENOMMAGE DE VARIABLES
// ============================================

const { name: userName, email: userEmail } = user;

console.log("\n=== 2. Renommage de variables ===");
console.log(`Nom utilisateur: ${userName}`);
console.log(`Email utilisateur: ${userEmail}`);

// ============================================
// 3. VALEURS PAR DÉFAUT
// ============================================

const settings: { theme: string; language?: string } = { theme: "dark" };
const { theme, language = "fr" } = settings;

console.log("\n=== 3. Valeurs par défaut ===");
console.log(`Thème: ${theme}`);
console.log(`Langue: ${language}`);

console.log("\n🎉 Exemples destructuration d'objets terminés!");
