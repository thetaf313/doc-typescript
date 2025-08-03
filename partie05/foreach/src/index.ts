/**
 * Exemple TypeScript : Méthode forEach()
 * Exécute une fonction pour chaque élément
 */

console.log("🎯 Méthode forEach() - Itérer sur les éléments");

// 1. Afficher chaque élément
const fruits: string[] = ["pomme", "banane", "orange"];
console.log("Liste des fruits:");
fruits.forEach((fruit) => console.log(`- ${fruit}`));

// 2. Avec index
const nombres: number[] = [10, 20, 30];
console.log("\nNombres avec index:");
nombres.forEach((nombre, index) => {
  console.log(`Index ${index}: ${nombre}`);
});

// 3. Modification d'objets externes
interface Compteur {
  valeur: number;
}

const compteur: Compteur = { valeur: 0 };
const scores: number[] = [5, 10, 15];

scores.forEach((score) => {
  compteur.valeur += score;
});

console.log("Total des scores:", compteur.valeur); // 30
