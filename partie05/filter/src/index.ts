/**
 * Exemple TypeScript : Méthode filter()
 * Filtre les éléments selon une condition
 */

console.log("🎯 Méthode filter() - Filtrer les éléments");

// 1. Filtrer les nombres pairs
const nombres: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pairs = nombres.filter((n) => n % 2 === 0);
console.log("Nombres pairs:", pairs); // [2, 4, 6, 8, 10]

// 2. Filtrer les mots longs
const mots: string[] = ["chat", "éléphant", "chien", "hippopotame", "rat"];
const motsLongs = mots.filter((mot) => mot.length > 5);
console.log("Mots longs:", motsLongs); // ["éléphant", "hippopotame"]

// 3. Filtrer des objets
interface Produit {
  nom: string;
  prix: number;
}

const produits: Produit[] = [
  { nom: "Livre", prix: 15 },
  { nom: "Ordinateur", prix: 800 },
  { nom: "Stylo", prix: 3 },
];

const produitsAbordables = produits.filter((p) => p.prix < 50);
console.log("Produits abordables:", produitsAbordables);
