/**
 * Exemple TypeScript pour le projet: tableau-en-read-only
 * 
 * Démonstration des tableaux en lecture seule (readonly) en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Tableaux readonly");

// ============================================
// 1. TABLEAUX READONLY BASIQUES
// ============================================

// Différentes façons de déclarer un tableau readonly
const scores: readonly number[] = [85, 92, 78, 96, 88];
const names: ReadonlyArray<string> = ["Alice", "Bob", "Charlie"];
const flags: readonly boolean[] = [true, false, true];

console.log("\n=== 1. Tableaux readonly basiques ===");
console.log("Scores:", scores);
console.log("Noms:", names);
console.log("Flags:", flags);

// Lecture OK
console.log("Premier score:", scores[0]);
console.log("Dernier nom:", names[names.length - 1]);

// Modification impossible
// scores.push(95); // Erreur ! readonly
// names[0] = "David"; // Erreur ! readonly
// flags.sort(); // Erreur ! readonly

console.log("Longueur des scores:", scores.length);

// ============================================
// 2. FONCTIONS AVEC PARAMÈTRES READONLY
// ============================================

// Fonction qui garantit de ne pas modifier le tableau d'entrée
function calculateAverage(numbers: readonly number[]): number {
    if (numbers.length === 0) return 0;
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    return sum / numbers.length;
}

function findMax(numbers: readonly number[]): number | undefined {
    if (numbers.length === 0) return undefined;
    
    return Math.max(...numbers);
}

function formatList(items: readonly string[], separator: string = ", "): string {
    return items.join(separator);
}

console.log("\n=== 2. Fonctions avec readonly ===");
console.log("Moyenne des scores:", calculateAverage(scores));
console.log("Score maximum:", findMax(scores));
console.log("Liste formatée:", formatList(names, " | "));

// ============================================
// 3. READONLY AVEC OBJETS DANS TABLEAUX
// ============================================

interface User {
    readonly id: number;
    name: string;
    email: string;
}

const users: readonly User[] = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" }
];

// Fonction pour chercher un utilisateur sans modifier le tableau
function findUserById(users: readonly User[], id: number): User | undefined {
    return users.find(user => user.id === id);
}

// Fonction pour créer une version filtrée (nouveau tableau)
function filterActiveUsers(users: readonly User[]): User[] {
    // On peut créer un nouveau tableau
    return users.filter(user => user.email.includes("@"));
}

console.log("\n=== 3. Readonly avec objets ===");
const foundUser = findUserById(users, 2);
console.log("Utilisateur trouvé:", foundUser);

const activeUsers = filterActiveUsers(users);
console.log("Utilisateurs actifs:", activeUsers.length);

// ============================================
// 4. CONVERSION READONLY <-> MUTABLE
// ============================================

// Tableau mutable
let mutableScores: number[] = [10, 20, 30];

// Conversion vers readonly (safe)
const readonlyScores: readonly number[] = mutableScores;

// Conversion depuis readonly (potentiellement dangereuse)
function makeArrayMutable<T>(arr: readonly T[]): T[] {
    return [...arr]; // Crée une copie mutable
}

function processScores(scores: readonly number[]): number[] {
    // Créer une copie mutable pour traitement
    const workingCopy = [...scores];
    
    // Maintenant on peut modifier la copie
    workingCopy.sort((a, b) => b - a); // Tri décroissant
    workingCopy.push(100); // Ajouter une valeur
    
    return workingCopy;
}

console.log("\n=== 4. Conversion readonly <-> mutable ===");
console.log("Scores originaux (readonly):", readonlyScores);

const processedScores = processScores(readonlyScores);
console.log("Scores traités (nouveau tableau):", processedScores);
console.log("Scores originaux inchangés:", readonlyScores);

// ============================================
// 5. READONLY AVEC TYPES GÉNÉRIQUES
// ============================================

// Interface générique avec tableau readonly
interface DataContainer<T> {
    readonly items: readonly T[];
    readonly count: number;
}

function createContainer<T>(items: T[]): DataContainer<T> {
    return {
        items: [...items], // Copie pour immutabilité
        count: items.length
    };
}

// Fonction utilitaire pour ajouter un élément (retourne nouveau container)
function addToContainer<T>(container: DataContainer<T>, newItem: T): DataContainer<T> {
    return {
        items: [...container.items, newItem],
        count: container.count + 1
    };
}

console.log("\n=== 5. Readonly avec génériques ===");

const numberContainer = createContainer([1, 2, 3]);
console.log("Container initial:", numberContainer);

const updatedContainer = addToContainer(numberContainer, 4);
console.log("Container mis à jour:", updatedContainer);
console.log("Container original inchangé:", numberContainer);

// ============================================
// 6. BONNES PRATIQUES
// ============================================

console.log("\n=== 6. Bonnes pratiques ===");
console.log("✅ Utilisez readonly pour les paramètres de fonction");
console.log("✅ Préférez readonly pour les données qui ne doivent pas changer");
console.log("✅ Créez des copies pour les modifications");
console.log("✅ Utilisez const assertions pour l'immutabilité complète");

// Const assertion pour immutabilité profonde
const config = [
    { env: "dev", port: 3000 },
    { env: "prod", port: 8080 }
] as const;

console.log("Config immutable:", config);
// config[0].port = 4000; // Erreur ! readonly
// config.push({ env: "test", port: 3001 }); // Erreur ! readonly

// Fonction helper pour créer des tableaux readonly
function createReadonlyArray<T>(...items: T[]): readonly T[] {
    return items;
}

const immutableList = createReadonlyArray("a", "b", "c");
console.log("Liste immutable:", immutableList);

console.log("\n🎉 Exemples tableaux readonly terminés!");

