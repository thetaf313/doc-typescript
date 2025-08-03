/**
 * Exemple TypeScript : Méthode splice()
 * Modifie un tableau en supprimant/ajoutant des éléments
 */

console.log("🎯 Méthode splice() - Modifier un tableau");

// 1. Supprimer des éléments
const nombres1: number[] = [1, 2, 3, 4, 5, 6];
const supprimes = nombres1.splice(2, 2); // À partir de l'index 2, supprimer 2 éléments
console.log("Éléments supprimés:", supprimes); // [3, 4]
console.log("Tableau après suppression:", nombres1); // [1, 2, 5, 6]

// 2. Ajouter des éléments
const fruits: string[] = ["pomme", "orange"];
fruits.splice(1, 0, "banane", "citron"); // À l'index 1, supprimer 0, ajouter 2 éléments
console.log("Fruits après ajout:", fruits); // ["pomme", "banane", "citron", "orange"]

// 3. Remplacer des éléments
const couleurs: string[] = ["rouge", "vert", "bleu"];
const remplacees = couleurs.splice(1, 1, "jaune", "violet");
console.log("Couleurs remplacées:", remplacees); // ["vert"]
console.log("Nouvelles couleurs:", couleurs); // ["rouge", "jaune", "violet", "bleu"]

// 4. Supprimer à partir d'un index jusqu'à la fin
const lettres: string[] = ["a", "b", "c", "d", "e"];
const finSupprimee = lettres.splice(2); // Supprimer à partir de l'index 2
console.log("Fin supprimée:", finSupprimee); // ["c", "d", "e"]
console.log("Lettres restantes:", lettres); // ["a", "b"]

