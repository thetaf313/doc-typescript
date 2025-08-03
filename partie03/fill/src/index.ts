/**
 * Exemple TypeScript pour le projet: fill
 * 
 * Démonstration de la méthode Array.fill() en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Array.fill()");

// ============================================
// 1. FILL BASIQUE
// ============================================

const numbers = new Array(5);
numbers.fill(0);

const strings = new Array(3);
strings.fill("hello");

const booleans = new Array(4);
booleans.fill(true);

console.log("\n=== 1. Fill basique ===");
console.log("Numbers filled with 0:", numbers);
console.log("Strings filled with 'hello':", strings);
console.log("Booleans filled with true:", booleans);

// ============================================
// 2. FILL AVEC RANGE (START, END)
// ============================================

const array = [1, 2, 3, 4, 5, 6, 7, 8];
console.log("\n=== 2. Fill avec range ===");
console.log("Original:", [...array]);

// Fill à partir de l'index 2
const result1 = [...array];
result1.fill(0, 2);
console.log("Fill 0 from index 2:", result1);

// Fill entre les index 1 et 4
const result2 = [...array];
result2.fill(99, 1, 4);
console.log("Fill 99 from index 1 to 4:", result2);

// Fill avec index négatifs
const result3 = [...array];
result3.fill(-1, -3, -1);
console.log("Fill -1 from -3 to -1:", result3);

// ============================================
// 3. FILL AVEC OBJETS
// ============================================

interface User {
    id: number;
    name: string;
    active: boolean;
}

// Attention: fill avec des objets partage la même référence
const usersShared = new Array(3).fill({ id: 0, name: "Default", active: false });
console.log("\n=== 3. Fill avec objets (attention aux références) ===");
console.log("Shared objects:", usersShared);

// Modification d'un élément affecte tous les autres (même référence)
usersShared[0].name = "Alice";
console.log("After modifying first element:", usersShared);

// Solution: créer des objets distincts
const usersDistinct: User[] = Array.from({ length: 3 }, (_, index) => ({
    id: index + 1,
    name: `User${index + 1}`,
    active: false
}));

console.log("Distinct objects:", usersDistinct);

usersDistinct[0].name = "Alice Modified";
console.log("After modifying first distinct element:", usersDistinct);

// Autre solution: fill puis map
const usersFillThenMap = new Array(3)
    .fill(null)
    .map((_, index) => ({
        id: index + 1,
        name: `Generated${index + 1}`,
        active: true
    }));

console.log("Fill then map:", usersFillThenMap);

console.log("\n🎉 Exemples Array.fill() terminés!");
