/**
 * Exemple TypeScript pour le projet: decorateurs-proprietes
 * 
 * Démonstration des décorateurs de propriétés en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Décorateurs de propriétés");

// ============================================
// 1. DÉCORATEUR DE PROPRIÉTÉ SIMPLE
// ============================================

function LogProperty(target: any, propertyName: string) {
    console.log(`\n=== 1. Décorateur de propriété simple ===`);
    console.log(`Propriété décorée: ${propertyName}`);
}

class User {
    @LogProperty
    name: string = "Alice";
    
    @LogProperty
    email: string = "alice@example.com";
    
    age: number = 25;
}

const user = new User();
console.log("Utilisateur:", user);

// ============================================
// 2. DÉCORATEUR AVEC VALIDATION
// ============================================

function MinLength(min: number) {
    return function(target: any, propertyName: string) {
        console.log(`\n=== 2. Décorateur avec validation ===`);
        console.log(`Propriété ${propertyName} doit avoir au moins ${min} caractères`);
    };
}

class Product {
    @MinLength(3)
    name: string = "Laptop";
    
    @MinLength(10)
    description: string = "Un ordinateur portable performant";
    
    price: number = 999;
}

const product = new Product();
console.log("Produit:", product);

// ============================================
// 3. DÉCORATEUR AVEC MÉTADONNÉES
// ============================================

function Required(target: any, propertyName: string) {
    console.log(`\n=== 3. Décorateur avec métadonnées ===`);
    console.log(`Propriété ${propertyName} marquée comme requise`);
    
    // Stockage des métadonnées (simulation)
    if (!target._requiredFields) {
        target._requiredFields = [];
    }
    target._requiredFields.push(propertyName);
}

class Settings {
    @Required
    theme: string = "dark";
    
    @Required
    language: string = "fr";
    
    debug: boolean = false;
}

const settings = new Settings();
console.log("Settings:", settings);
console.log("Required fields:", (settings as any)._requiredFields);

console.log("\n🎉 Exemples décorateurs de propriétés terminés!");
