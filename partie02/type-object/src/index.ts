/**
 * Exemple TypeScript pour le projet: type-object
 *
 * Démonstration du type object en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Type Object");

// ============================================
// 1. OBJETS SIMPLES
// ============================================

const person: { name: string; age: number } = {
  name: "Alice",
  age: 25,
};

console.log("\n=== 1. Objets simples ===");
console.log(`Personne:`, person);
console.log(`Nom: ${person.name}, Âge: ${person.age}`);

// ============================================
// 2. PROPRIÉTÉS OPTIONNELLES
// ============================================

const user: {
  id: number;
  name: string;
  email?: string;
} = {
  id: 1,
  name: "Bob",
  // email est optionnel
};

console.log("\n=== 2. Propriétés optionnelles ===");
console.log(`Utilisateur:`, user);

// ============================================
// 3. MÉTHODES DANS LES OBJETS
// ============================================

const calculator: {
  add: (a: number, b: number) => number;
  multiply: (a: number, b: number) => number;
} = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};

console.log("\n=== 3. Méthodes dans les objets ===");
console.log(`5 + 3 = ${calculator.add(5, 3)}`);
console.log(`5 * 3 = ${calculator.multiply(5, 3)}`);

console.log("\n🎉 Exemples type object terminés!");
