/**
 * Exemple TypeScript : Méthode every()
 * Teste si tous les éléments respectent une condition
 */

console.log("🎯 Méthode every() - Tester tous les éléments");

// 1. Vérifier si tous les nombres sont positifs
const nombres: number[] = [2, 4, 6, 8, 10];
const tousPositifs = nombres.every((n) => n > 0);
console.log("Tous positifs:", tousPositifs); // true

// 2. Vérifier si tous les nombres sont pairs
const tousPairs = nombres.every((n) => n % 2 === 0);
console.log("Tous pairs:", tousPairs); // true

// 3. Avec des objets
interface Personne {
  nom: string;
  age: number;
}

const personnes: Personne[] = [
  { nom: "Alice", age: 25 },
  { nom: "Bob", age: 30 },
  { nom: "Charlie", age: 22 },
];

const tousAdultes = personnes.every((p) => p.age >= 18);
console.log("Tous adultes:", tousAdultes); // true
