/**
 * Exemple TypeScript pour le projet: attributs-et-methodes-optionnels-in-interface
 *
 * Démonstration des attributs et méthodes optionnels dans les interfaces TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log(
  "🎯 Démarrage du projet TypeScript - Attributs et méthodes optionnels"
);

// ============================================
// 1. PROPRIÉTÉS OPTIONNELLES
// ============================================

interface Person {
  id: number;
  name: string;
  email?: string; // Optionnel
  phone?: string; // Optionnel
  age?: number; // Optionnel
}

const person1: Person = {
  id: 1,
  name: "Alice",
  // email, phone et age sont optionnels
};

const person2: Person = {
  id: 2,
  name: "Bob",
  email: "bob@example.com",
  age: 30,
};

console.log("\n=== 1. Propriétés optionnelles ===");
console.log("Person1 (minimal):", person1);
console.log("Person2 (complet):", person2);

// ============================================
// 2. MÉTHODES OPTIONNELLES
// ============================================

interface Calculator {
  add(a: number, b: number): number;
  subtract?(a: number, b: number): number; // Méthode optionnelle
  multiply?(a: number, b: number): number; // Méthode optionnelle
}

const basicCalculator: Calculator = {
  add: (a, b) => a + b,
  // subtract et multiply sont optionnelles
};

const advancedCalculator: Calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
};

console.log("\n=== 2. Méthodes optionnelles ===");
console.log("Addition basique:", basicCalculator.add(5, 3));
console.log("Addition avancée:", advancedCalculator.add(5, 3));

if (advancedCalculator.subtract) {
  console.log("Soustraction:", advancedCalculator.subtract(5, 3));
}

// ============================================
// 3. CONFIGURATION AVEC OPTIONNELS
// ============================================

interface ApiConfig {
  url: string;
  timeout?: number;
  retries?: number;
  headers?: { [key: string]: string };
  onSuccess?(data: any): void;
  onError?(error: string): void;
}

const minimalConfig: ApiConfig = {
  url: "https://api.example.com",
};

const fullConfig: ApiConfig = {
  url: "https://api.example.com",
  timeout: 5000,
  retries: 3,
  headers: { Authorization: "Bearer token123" },
  onSuccess: (data) => console.log("Succès:", data),
  onError: (error) => console.log("Erreur:", error),
};

console.log("\n=== 3. Configuration avec optionnels ===");
console.log("Config minimale:", minimalConfig);
console.log("Config complète:", Object.keys(fullConfig));

// Utilisation sécurisée des méthodes optionnelles
if (fullConfig.onSuccess) {
  fullConfig.onSuccess({ message: "Test réussi" });
}

console.log("\n🎉 Exemples attributs et méthodes optionnels terminés!");
