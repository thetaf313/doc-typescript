/**
 * Exemple TypeScript pour le projet: index-properties
 * 
 * Démonstration des index signatures en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Index Properties");

// ============================================
// 1. INDEX SIGNATURE BASIQUE
// ============================================

interface StringDictionary {
    [key: string]: string;
}

const colors: StringDictionary = {
    primary: "blue",
    secondary: "green",
    accent: "red"
};

console.log("\n=== 1. Index signature basique ===");
console.log("Colors:", colors);
console.log("Primary color:", colors["primary"]);

// ============================================
// 2. INDEX AVEC TYPES MIXTES
// ============================================

interface UserSettings {
    [key: string]: string | number | boolean;
    theme: string;  // Propriété requise
}

const settings: UserSettings = {
    theme: "dark",
    fontSize: 14,
    notifications: true,
    language: "fr"
};

console.log("\n=== 2. Index avec types mixtes ===");
console.log("Settings:", settings);

// ============================================
// 3. INDEX NUMÉRIQUE
// ============================================

interface NumberArray {
    [index: number]: string;
}

const fruits: NumberArray = {
    0: "pomme",
    1: "banane",
    2: "orange"
};

console.log("\n=== 3. Index numérique ===");
console.log("Fruits:", fruits);
console.log("First fruit:", fruits[0]);

console.log("\n🎉 Exemples index properties terminés!");
