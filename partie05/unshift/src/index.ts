/**
 * Exemple TypeScript : Méthode unshift()
 * Ajoute un ou plusieurs éléments au début du tableau
 */

console.log("🎯 Méthode unshift() - Ajouter au début du tableau");

// 1. Ajouter un élément au début
const nombres: number[] = [20, 30, 40];
console.log("Tableau initial:", nombres); // [20, 30, 40]

const nouvelleLongueur = nombres.unshift(10);
console.log("Nouvelle longueur:", nouvelleLongueur); // 4
console.log("Tableau après unshift:", nombres); // [10, 20, 30, 40]

// 2. Ajouter plusieurs éléments
const fruits: string[] = ["orange", "citron"];
fruits.unshift("pomme", "banane");
console.log("Fruits avec ajouts:", fruits); // ["pomme", "banane", "orange", "citron"]

// 3. Unshift avec différents types (union)
const melange: (string | number)[] = [100, "fin"];
melange.unshift("début", 0);
console.log("Mélange:", melange); // ["début", 0, 100, "fin"]

// 4. Utilisation avec une pile inversée
const pile: string[] = [];
pile.unshift("troisième");
pile.unshift("deuxième");  
pile.unshift("premier");
console.log("Ordre d'insertion au début:", pile); // ["premier", "deuxième", "troisième"]

console.log("Récupération LIFO:", pile.shift()); // "premier"
console.log("Pile restante:", pile); // ["deuxième", "troisième"]

