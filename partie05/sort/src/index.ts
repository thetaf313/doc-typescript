/**
 * Exemple TypeScript : Méthode sort()
 * Trie les éléments du tableau
 */

console.log("🎯 Méthode sort() - Trier un tableau");

// 1. Tri de chaînes (ordre alphabétique)
const fruits: string[] = ["banane", "pomme", "orange", "citron"];
const fruitsTriés = [...fruits].sort(); // Copie pour préserver l'original
console.log("Fruits triés:", fruitsTriés); // ["banane", "citron", "orange", "pomme"]

// 2. Tri de nombres (avec fonction de comparaison)
const nombres: number[] = [30, 5, 100, 2, 40];
const nombresTriés = [...nombres].sort((a, b) => a - b);
console.log("Nombres triés croissant:", nombresTriés); // [2, 5, 30, 40, 100]

const nombresDecroissant = [...nombres].sort((a, b) => b - a);
console.log("Nombres triés décroissant:", nombresDecroissant); // [100, 40, 30, 5, 2]

// 3. Tri d'objets
interface Personne {
  nom: string;
  age: number;
}

const personnes: Personne[] = [
  { nom: "Alice", age: 25 },
  { nom: "Bob", age: 20 },
  { nom: "Charlie", age: 30 },
];

const personnesParAge = [...personnes].sort((a, b) => a.age - b.age);
console.log(
  "Personnes par âge:",
  personnesParAge.map((p) => `${p.nom}: ${p.age}`)
);
