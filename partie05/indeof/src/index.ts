/**
 * Exemple TypeScript : Méthode indexOf()
 * Trouve l'index de la première occurrence d'un élément
 */

console.log("🎯 Méthode indexOf() - Trouver l'index d'un élément");

// 1. Recherche dans un tableau de nombres
const nombres: number[] = [10, 20, 30, 20, 40];
const index20 = nombres.indexOf(20);
console.log("Index de 20:", index20); // 1 (première occurrence)

// 2. Élément non trouvé
const indexInexistant = nombres.indexOf(99);
console.log("Index de 99:", indexInexistant); // -1

// 3. Recherche dans un tableau de chaînes
const couleurs: string[] = ["rouge", "vert", "bleu", "vert"];
const indexVert = couleurs.indexOf("vert");
console.log("Index de 'vert':", indexVert); // 1

// 4. Recherche à partir d'une position
const indexVertSuivant = couleurs.indexOf("vert", 2);
console.log("Index de 'vert' à partir de 2:", indexVertSuivant); // 3

// 5. Vérification d'existence
const fruits: string[] = ["pomme", "banane", "orange"];
const existePomme = fruits.indexOf("pomme") !== -1;
console.log("Pomme existe:", existePomme); // true

