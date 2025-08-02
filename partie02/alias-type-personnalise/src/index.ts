/**
 * Exemple TypeScript pour le projet: alias-type-personnalise
 *
 * Démonstration des alias de types personnalisés en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Alias de Types");

// ============================================
// 1. ALIAS DE TYPES SIMPLES
// ============================================

type UserID = string;
type Age = number;
type IsActive = boolean;

const userId: UserID = "user_123";
const userAge: Age = 25;
const active: IsActive = true;

console.log("\n=== 1. Alias de types simples ===");
console.log(`ID utilisateur: ${userId}`);
console.log(`Âge: ${userAge}`);
console.log(`Actif: ${active}`);

// ============================================
// 2. ALIAS POUR OBJETS
// ============================================

type User = {
  id: UserID;
  name: string;
  age: Age;
  active: IsActive;
};

const user: User = {
  id: "user_456",
  name: "Alice",
  age: 30,
  active: true,
};

console.log("\n=== 2. Alias pour objets ===");
console.log(`Utilisateur:`, user);

// ============================================
// 3. ALIAS POUR UNIONS
// ============================================

type Status = "pending" | "completed" | "failed";
type Theme = "light" | "dark";

const taskStatus: Status = "completed";
const appTheme: Theme = "dark";

console.log("\n=== 3. Alias pour unions ===");
console.log(`Statut: ${taskStatus}`);
console.log(`Thème: ${appTheme}`);

console.log("\n🎉 Exemples d'alias de types terminés!");
