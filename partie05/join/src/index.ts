/**
 * Exemple TypeScript : Méthode join()
 * Convertit un tableau en chaîne avec un séparateur
 */

console.log("🎯 Méthode join() - Convertir tableau en chaîne");

// 1. Join avec virgule (par défaut)
const fruits: string[] = ["pomme", "banane", "orange"];
const chaineVirgule = fruits.join();
console.log("Avec virgule:", chaineVirgule); // "pomme,banane,orange"

// 2. Join avec séparateur personnalisé
const chaineTiret = fruits.join(" - ");
console.log("Avec tiret:", chaineTiret); // "pomme - banane - orange"

// 3. Join avec espace
const mots: string[] = ["Hello", "TypeScript", "World"];
const phrase = mots.join(" ");
console.log("Phrase:", phrase); // "Hello TypeScript World"

// 4. Join de nombres
const nombres: number[] = [1, 2, 3, 4, 5];
const chaineNombres = nombres.join(" + ");
console.log("Somme:", chaineNombres); // "1 + 2 + 3 + 4 + 5"

// 5. Join sans séparateur
const lettres: string[] = ["T", "S"];
const sigle = lettres.join("");
console.log("Sigle:", sigle); // "TS"

