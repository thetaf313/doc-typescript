/**
 * Exemple TypeScript : Méthode shift()
 * Supprime et retourne le premier élément du tableau
 */

console.log("🎯 Méthode shift() - Supprimer le premier élément");

// 1. Shift sur un tableau de nombres
const nombres: number[] = [10, 20, 30, 40];
console.log("Tableau initial:", nombres); // [10, 20, 30, 40]

const premierElement = nombres.shift();
console.log("Élément supprimé:", premierElement); // 10
console.log("Tableau après shift:", nombres); // [20, 30, 40]

// 2. Shift sur un tableau de chaînes
const fruits: string[] = ["pomme", "banane", "orange"];
const premierFruit = fruits.shift();
console.log("Premier fruit:", premierFruit); // "pomme"
console.log("Fruits restants:", fruits); // ["banane", "orange"]

// 3. Shift sur un tableau vide
const tableauVide: number[] = [];
const elementVide = tableauVide.shift();
console.log("Shift sur tableau vide:", elementVide); // undefined

// 4. Utilisation avec une file (FIFO)
const file: string[] = [];
file.push("premier arrivé");
file.push("deuxième arrivé");
file.push("troisième arrivé");

console.log("Premier servi:", file.shift()); // "premier arrivé"
console.log("File restante:", file); // ["deuxième arrivé", "troisième arrivé"]

