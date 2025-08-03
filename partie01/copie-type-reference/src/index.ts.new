/**
 * Exemple TypeScript pour le projet: copie-type-reference
 * 
 * Démonstration de la copie des types par référence en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Copie types par référence");

// ============================================
// 1. COPIE SUPERFICIELLE D'OBJETS
// ============================================

const originalUser = {
    name: "Alice",
    age: 25,
    preferences: {
        theme: "dark",
        language: "fr"
    }
};

const shallowCopy = { ...originalUser };
shallowCopy.preferences.theme = "light";

console.log("\n=== 1. Copie superficielle ===");
console.log("Original:", originalUser);
console.log("Shallow copy:", shallowCopy);
console.log("Les préférences sont partagées !");

// ============================================
// 2. COPIE PROFONDE
// ============================================

const originalData = {
    user: "Bob",
    settings: {
        notifications: true,
        privacy: { public: false }
    }
};

const deepCopy = JSON.parse(JSON.stringify(originalData));
deepCopy.settings.privacy.public = true;

console.log("\n=== 2. Copie profonde ===");
console.log("Original:", originalData);
console.log("Deep copy:", deepCopy);
console.log("Les objets sont indépendants !");

// ============================================
// 3. COPIE AVEC TYPES TYPESCRIPT
// ============================================

interface Config {
    app: string;
    database: {
        host: string;
        port: number;
    };
}

const config: Config = {
    app: "MyApp",
    database: {
        host: "localhost",
        port: 5432
    }
};

const configCopy: Config = {
    ...config,
    database: { ...config.database }
};

configCopy.database.port = 3306;

console.log("\n=== 3. Copie avec types TypeScript ===");
console.log("Config original:", config);
console.log("Config copie:", configCopy);

console.log("\n🎉 Exemples copie types par référence terminés!");
