/**
 * Exemple TypeScript : Méthodes reduceRight() vs reduce()
 * Comparaison des réductions de droite à gauche vs gauche à droite
 */

console.log("🎯 reduceRight vs reduce - Sens de réduction");

// 1. Différence avec les chaînes
const lettres: string[] = ["a", "b", "c", "d"];

const gaucheADroite = lettres.reduce((acc, lettre) => acc + lettre, "");
console.log("Gauche à droite:", gaucheADroite); // "abcd"

const droiteAGauche = lettres.reduceRight((acc, lettre) => acc + lettre, "");
console.log("Droite à gauche:", droiteAGauche); // "dcba"

// 2. Avec des opérations non-commutatives
const nombres: number[] = [1, 2, 3, 4];

const divisionGD = nombres.reduce((acc, n) => acc / n);
console.log("Division G→D:", divisionGD); // ((1/2)/3)/4 = 0.041...

const divisionDG = nombres.reduceRight((acc, n) => acc / n);
console.log("Division D→G:", divisionDG); // 4/(3/(2/1)) = 2.666...

// 3. Construction de structure imbriquée
const mots: string[] = ["Hello", "TypeScript", "World"];

const structureGD = mots.reduce((acc, mot) => `(${acc} ${mot})`, "");
console.log("Structure G→D:", structureGD);

const structureDG = mots.reduceRight((acc, mot) => `(${mot} ${acc})`, "");
console.log("Structure D→G:", structureDG);

