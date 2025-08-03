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

function identity<T>(arg: T): T {
    return arg;
}

console.log("\n=== 1. Fonction générique basique ===");
console.log("String:", identity<string>("Hello"));
console.log("Number:", identity<number>(42));
console.log("Boolean:", identity<boolean>(true));

// ============================================
// 2. INTERFACE GÉNÉRIQUE
// ============================================

interface Box<T> {
    content: T;
    label: string;
}

const stringBox: Box<string> = {
    content: "Important message",
    label: "Message Box"
};

const numberBox: Box<number> = {
    content: 100,
    label: "Score Box"
};

console.log("\n=== 2. Interface générique ===");
console.log("String box:", stringBox);
console.log("Number box:", numberBox);

// ============================================
// 3. CLASSE GÉNÉRIQUE
// ============================================

class Container<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return this.items;
    }
}

const stringContainer = new Container<string>();
stringContainer.add("apple");
stringContainer.add("banana");

const numberContainer = new Container<number>();
numberContainer.add(1);
numberContainer.add(2);

console.log("\n=== 3. Classe générique ===");
console.log("String container:", stringContainer.getAll());
console.log("Number container:", numberContainer.getAll());

console.log("\n🎉 Exemples variables de type terminés!");
