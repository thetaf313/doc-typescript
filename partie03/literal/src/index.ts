/**
 * Exemple TypeScript pour le projet: literal
 * 
 * Démonstration des types littéraux en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types littéraux");

// ============================================
// 1. TYPES LITTÉRAUX DE CHAÎNES
// ============================================

type Theme = "light" | "dark" | "auto";
type Size = "small" | "medium" | "large";

function setTheme(theme: Theme): void {
    console.log(`Thème défini: ${theme}`);
}

function setSize(size: Size): void {
    console.log(`Taille définie: ${size}`);
}

console.log("\n=== 1. Types littéraux de chaînes ===");
setTheme("dark");       // ✅ Valide
setSize("medium");      // ✅ Valide
// setTheme("blue");    // ❌ Erreur: "blue" n'est pas assignable au type Theme
// setSize("tiny");     // ❌ Erreur: "tiny" n'est pas assignable au type Size

// ============================================
// 2. TYPES LITTÉRAUX NUMÉRIQUES
// ============================================

type HttpStatus = 200 | 404 | 500;
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

function handleResponse(status: HttpStatus): string {
    switch (status) {
        case 200:
            return "Succès";
        case 404:
            return "Non trouvé";
        case 500:
            return "Erreur serveur";
        default:
            return "Status inconnu";
    }
}

function rollDice(): DiceRoll {
    return (Math.floor(Math.random() * 6) + 1) as DiceRoll;
}

console.log("\n=== 2. Types littéraux numériques ===");
console.log("Response 200:", handleResponse(200));
console.log("Response 404:", handleResponse(404));
console.log("Dice roll:", rollDice());

// ============================================
// 3. OBJETS AVEC TYPES LITTÉRAUX
// ============================================

interface Button {
    text: string;
    variant: "primary" | "secondary" | "danger";
    size: "sm" | "md" | "lg";
    disabled?: boolean;
}

interface ApiConfig {
    method: "GET" | "POST" | "PUT" | "DELETE";
    endpoint: string;
    timeout: 5000 | 10000 | 30000;
}

const primaryButton: Button = {
    text: "Enregistrer",
    variant: "primary",
    size: "md"
};

const dangerButton: Button = {
    text: "Supprimer",
    variant: "danger",
    size: "sm",
    disabled: false
};

const apiConfig: ApiConfig = {
    method: "POST",
    endpoint: "/api/users",
    timeout: 10000
};

console.log("\n=== 3. Objets avec types littéraux ===");
console.log("Primary button:", primaryButton);
console.log("Danger button:", dangerButton);
console.log("API config:", apiConfig);

// Fonction utilisant des types littéraux
function createButton(variant: Button["variant"], size: Button["size"]): Button {
    return {
        text: `Button ${variant}`,
        variant,
        size
    };
}

const autoButton = createButton("secondary", "lg");
console.log("Auto button:", autoButton);

console.log("\n🎉 Exemples types littéraux terminés!");
