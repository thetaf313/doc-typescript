/**
 * Exemple TypeScript pour le projet: decorateurs-classes
 * 
 * Démonstration des décorateurs de classes en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Décorateurs de classes");

// ============================================
// 1. DÉCORATEUR DE CLASSE SIMPLE
// ============================================

function LogClass(target: any) {
    console.log(`\n=== 1. Décorateur de classe ===`);
    console.log(`Classe décorée: ${target.name}`);
}

@LogClass
class User {
    constructor(public name: string) {}
}

const user = new User("Alice");
console.log("Utilisateur créé:", user.name);

// ============================================
// 2. DÉCORATEUR AVEC FACTORY
// ============================================

function WithTimestamp(format: string) {
    return function(target: any) {
        console.log(`\n=== 2. Décorateur avec factory ===`);
        target.prototype.timestamp = new Date().toLocaleString(format);
        console.log(`Timestamp ajouté au format: ${format}`);
    };
}

@WithTimestamp("fr-FR")
class Product {
    constructor(public name: string) {}
}

const product = new Product("Laptop");
console.log("Produit:", product.name);
console.log("Timestamp:", (product as any).timestamp);

// ============================================
// 3. DÉCORATEUR DE PROPRIÉTÉ
// ============================================

function ReadOnly(target: any, propertyName: string) {
    console.log(`\n=== 3. Décorateur de propriété ===`);
    console.log(`Propriété ${propertyName} marquée comme lecture seule`);
}

class Settings {
    @ReadOnly
    version: string = "1.0.0";
    
    theme: string = "dark";
}

const settings = new Settings();
console.log("Settings:", settings);

console.log("\n🎉 Exemples décorateurs terminés!");
