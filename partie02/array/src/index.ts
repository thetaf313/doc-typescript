/**
 * Exemple TypeScript pour le projet: array
 *
 * Démonstration des tableaux en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Array");

// ============================================
// 1. DÉCLARATION DE TABLEAUX
// ============================================

const numbers: number[] = [1, 2, 3, 4, 5];
const names: string[] = ["Alice", "Bob", "Charlie"];
const flags: Array<boolean> = [true, false, true];

console.log("\n=== 1. Déclaration de tableaux ===");
console.log("Nombres:", numbers);
console.log("Noms:", names);
console.log("Drapeaux:", flags);

// ============================================
// 2. MÉTHODES DE TABLEAU
// ============================================

console.log("\n=== 2. Méthodes de tableau ===");
console.log(`Longueur: ${numbers.length}`);
console.log(`Premier élément: ${numbers[0]}`);

numbers.push(6);
console.log("Après push(6):", numbers);

const doubled = numbers.map((n) => n * 2);
console.log("Doublés:", doubled);

const evens = numbers.filter((n) => n % 2 === 0);
console.log("Pairs:", evens);

// ============================================
// 3. TABLEAUX D'OBJETS
// ============================================

interface Person {
  name: string;
  age: number;
}

const people: Person[] = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
];

console.log("\n=== 3. Tableaux d'objets ===");
console.log("Personnes:", people);

const adults = people.filter((person) => person.age >= 30);
console.log("Adultes:", adults);

console.log("\n🎉 Exemples array terminés!");
