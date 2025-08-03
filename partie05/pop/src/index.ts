/**
 * Exemple TypeScript : Méthode pop()
 * Supprime et retourne le dernier élément du tableau
 */

console.log("🎯 Méthode pop() - Supprimer le dernier élément");

// 1. Pop sur un tableau de nombres
const nombres: number[] = [10, 20, 30, 40];
console.log("Tableau initial:", nombres); // [10, 20, 30, 40]

const dernierElement = nombres.pop();
console.log("Élément supprimé:", dernierElement); // 40
console.log("Tableau après pop:", nombres); // [10, 20, 30]

// 2. Pop sur un tableau de chaînes
const fruits: string[] = ["pomme", "banane", "orange"];
const dernierFruit = fruits.pop();
console.log("Dernier fruit:", dernierFruit); // "orange"
console.log("Fruits restants:", fruits); // ["pomme", "banane"]

// 3. Pop sur un tableau vide
const tableauVide: number[] = [];
const elementVide = tableauVide.pop();
console.log("Pop sur tableau vide:", elementVide); // undefined

// 4. Utilisation avec une pile (LIFO)
const pile: string[] = [];
pile.push("premier");
pile.push("deuxième");
pile.push("troisième");

console.log("Dépilage:", pile.pop()); // "troisième"
console.log("Pile restante:", pile); // ["premier", "deuxième"]

