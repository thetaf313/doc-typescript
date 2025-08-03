/**
 * Exemple TypeScript : Méthode reduce()
 * Réduit un tableau à une seule valeur
 */

console.log("🎯 Méthode reduce() - Réduire un tableau");

// 1. Somme de nombres
const nombres: number[] = [1, 2, 3, 4, 5];
const somme = nombres.reduce((acc, current) => acc + current, 0);
console.log("Somme:", somme); // 15

// 2. Produit de nombres
const produit = nombres.reduce((acc, current) => acc * current, 1);
console.log("Produit:", produit); // 120

// 3. Trouver le maximum
const max = nombres.reduce((acc, current) => Math.max(acc, current));
console.log("Maximum:", max); // 5

// 4. Compter les occurrences
const mots: string[] = ["chat", "chien", "chat", "oiseau", "chat"];
const comptage = mots.reduce((acc, mot) => {
  acc[mot] = (acc[mot] || 0) + 1;
  return acc;
}, {} as Record<string, number>);
console.log("Comptage:", comptage); // {chat: 3, chien: 1, oiseau: 1}

// 5. Construire une chaîne
const lettres: string[] = ["T", "y", "p", "e", "S", "c", "r", "i", "p", "t"];
const mot = lettres.reduce((acc, lettre) => acc + lettre, "");
console.log("Mot formé:", mot); // "TypeScript"

