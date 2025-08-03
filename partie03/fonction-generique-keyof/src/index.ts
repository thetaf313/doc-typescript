/**
 * Exemple TypeScript pour le projet: fonction-generique-keyof
 * 
 * Démonstration des fonctions génériques avec keyof en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Fonctions génériques keyof");

// ============================================
// 1. KEYOF BASIQUE
// ============================================

interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    age: 25
};

console.log("\n=== 1. Keyof basique ===");
const userName = getProperty(user, "name");     // string
const userAge = getProperty(user, "age");       // number
const userId = getProperty(user, "id");         // number

console.log("Name:", userName);
console.log("Age:", userAge);
console.log("ID:", userId);

// getProperty(user, "invalid"); // ❌ Erreur: "invalid" n'existe pas dans User

// ============================================
// 2. FONCTION PICK PERSONNALISÉE
// ============================================

function pick<T, K extends keyof T>(obj: T, ...keys: K[]): Pick<T, K> {
    const result = {} as Pick<T, K>;
    for (const key of keys) {
        result[key] = obj[key];
    }
    return result;
}

function omit<T, K extends keyof T>(obj: T, ...keys: K[]): Omit<T, K> {
    const result = { ...obj };
    for (const key of keys) {
        delete result[key];
    }
    return result;
}

console.log("\n=== 2. Fonction pick personnalisée ===");
const userBasicInfo = pick(user, "name", "email");
const userWithoutEmail = omit(user, "email");

console.log("Basic info:", userBasicInfo);     // { name: string, email: string }
console.log("Without email:", userWithoutEmail); // { id: number, name: string, age: number }

// ============================================
// 3. VALIDATION AVEC KEYOF
// ============================================

type ValidationRule<T> = {
    [K in keyof T]?: (value: T[K]) => string | null;
};

function validate<T>(obj: T, rules: ValidationRule<T>): { [K in keyof T]?: string } {
    const errors: { [K in keyof T]?: string } = {};
    
    for (const key in rules) {
        const rule = rules[key];
        if (rule) {
            const error = rule(obj[key]);
            if (error) {
                errors[key] = error;
            }
        }
    }
    
    return errors;
}

const userValidationRules: ValidationRule<User> = {
    name: (value) => value.length < 2 ? "Nom trop court" : null,
    email: (value) => value.includes("@") ? null : "Email invalide",
    age: (value) => value < 0 || value > 120 ? "Âge invalide" : null
};

console.log("\n=== 3. Validation avec keyof ===");
const validUser: User = { id: 1, name: "Alice", email: "alice@example.com", age: 25 };
const invalidUser: User = { id: 2, name: "A", email: "invalid", age: -5 };

const validErrors = validate(validUser, userValidationRules);
const invalidErrors = validate(invalidUser, userValidationRules);

console.log("Valid user errors:", validErrors);     // {}
console.log("Invalid user errors:", invalidErrors); // { name: "...", email: "...", age: "..." }

// Fonction helper pour vérifier si valide
function isValid<T>(errors: { [K in keyof T]?: string }): boolean {
    return Object.keys(errors).length === 0;
}

console.log("Valid user is valid:", isValid(validErrors));
console.log("Invalid user is valid:", isValid(invalidErrors));

console.log("\n🎉 Exemples fonctions génériques keyof terminés!");
