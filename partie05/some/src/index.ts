/**
 * Exemple TypeScript : Méthode some()
 * Teste si au moins un élément respecte une condition
 */

console.log("🎯 Méthode some() - Tester au moins un élément");

// 1. Vérifier si au moins un nombre est pair
const nombres: number[] = [1, 3, 5, 6, 7];
const auMoinsUnPair = nombres.some((n) => n % 2 === 0);
console.log("Au moins un pair:", auMoinsUnPair); // true (6 est pair)

// 2. Vérifier si au moins un nombre est négatif
const positifs: number[] = [1, 2, 3, 4, 5];
const auMoinsUnNegatif = positifs.some((n) => n < 0);
console.log("Au moins un négatif:", auMoinsUnNegatif); // false

// 3. Avec des chaînes
const mots: string[] = ["chat", "chien", "éléphant"];
const auMoinsUnLong = mots.some((mot) => mot.length > 5);
console.log("Au moins un mot long:", auMoinsUnLong); // true ("éléphant")

// 4. Avec des objets
interface Personne {
  nom: string;
  age: number;
}

const personnes: Personne[] = [
  { nom: "Alice", age: 15 },
  { nom: "Bob", age: 25 },
  { nom: "Charlie", age: 17 },
];

const auMoinsUnAdulte = personnes.some((p) => p.age >= 18);
console.log("Au moins un adulte:", auMoinsUnAdulte); // true (Bob)
