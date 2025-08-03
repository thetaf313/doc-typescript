/**
 * Exemple TypeScript : Méthode concat()
 * Concatène des tableaux pour créer un nouveau tableau
 */

console.log("🎯 Méthode concat() - Concaténation de tableaux");

// 1. Concat simple de deux tableaux
const nombres1: number[] = [1, 2, 3];
const nombres2: number[] = [4, 5, 6];
const concatenes = nombres1.concat(nombres2);
console.log("Tableaux concaténés:", concatenes); // [1, 2, 3, 4, 5, 6]

// 2. Concat multiple
const fruits: string[] = ["pomme", "banane"];
const legumes: string[] = ["carotte", "brocoli"];
const epices: string[] = ["poivre", "sel"];
const aliments = fruits.concat(legumes, epices);
console.log("Aliments:", aliments);

// 3. Concat avec éléments individuels
const base: number[] = [10, 20];
const resultat = base.concat(30, 40, [50, 60]);
console.log("Résultat:", resultat); // [10, 20, 30, 40, 50, 60]

