"use strict";
/**
 * Exemple TypeScript pour le projet: type-variables
 *
 * Démonstration des variables de type (generics) en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */
console.log("🎯 Démarrage du projet TypeScript - Variables de type");
// ============================================
// 1. FONCTION GÉNÉRIQUE BASIQUE
// ============================================
function identity(arg) {
    return arg;
}
console.log("\n=== 1. Fonction générique basique ===");
console.log("String:", identity("Hello"));
console.log("Number:", identity(42));
console.log("Boolean:", identity(true));
const stringBox = {
    content: "Important message",
    label: "Message Box"
};
const numberBox = {
    content: 100,
    label: "Score Box"
};
console.log("\n=== 2. Interface générique ===");
console.log("String box:", stringBox);
console.log("Number box:", numberBox);
// ============================================
// 3. CLASSE GÉNÉRIQUE
// ============================================
class Container {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
const stringContainer = new Container();
stringContainer.add("apple");
stringContainer.add("banana");
const numberContainer = new Container();
numberContainer.add(1);
numberContainer.add(2);
console.log("\n=== 3. Classe générique ===");
console.log("String container:", stringContainer.getAll());
console.log("Number container:", numberContainer.getAll());
console.log("\n🎉 Exemples variables de type terminés!");
