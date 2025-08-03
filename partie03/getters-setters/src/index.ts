/**
 * Exemple TypeScript pour le projet: getters-setters
 * 
 * Démonstration des getters et setters en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Getters et Setters");

// ============================================
// 1. GETTERS ET SETTERS BASIQUES
// ============================================

class User {
    private _name: string = "";
    private _age: number = 0;

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        if (value.length < 2) {
            throw new Error("Le nom doit avoir au moins 2 caractères");
        }
        this._name = value;
    }

    get age(): number {
        return this._age;
    }

    set age(value: number) {
        if (value < 0 || value > 120) {
            throw new Error("L'âge doit être entre 0 et 120");
        }
        this._age = value;
    }
}

console.log("\n=== 1. Getters et setters basiques ===");
const user = new User();
user.name = "Alice";
user.age = 25;

console.log(`Nom: ${user.name}`);
console.log(`Âge: ${user.age}`);

// ============================================
// 2. PROPRIÉTÉ CALCULÉE
// ============================================

class Rectangle {
    constructor(
        private _width: number,
        private _height: number
    ) {}

    get width(): number {
        return this._width;
    }

    set width(value: number) {
        if (value <= 0) {
            throw new Error("La largeur doit être positive");
        }
        this._width = value;
    }

    get height(): number {
        return this._height;
    }

    set height(value: number) {
        if (value <= 0) {
            throw new Error("La hauteur doit être positive");
        }
        this._height = value;
    }

    // Propriété calculée (getter seul)
    get area(): number {
        return this._width * this._height;
    }

    get perimeter(): number {
        return 2 * (this._width + this._height);
    }
}

console.log("\n=== 2. Propriété calculée ===");
const rectangle = new Rectangle(5, 3);
console.log(`Largeur: ${rectangle.width}`);
console.log(`Hauteur: ${rectangle.height}`);
console.log(`Aire: ${rectangle.area}`);
console.log(`Périmètre: ${rectangle.perimeter}`);

rectangle.width = 8;
console.log(`Nouvelle aire: ${rectangle.area}`);

// ============================================
// 3. VALIDATION ET TRANSFORMATION
// ============================================

class Product {
    private _price: number = 0;
    private _name: string = "";

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        // Transformation automatique
        this._name = value.trim().toLowerCase();
    }

    get displayName(): string {
        // Getter avec transformation pour l'affichage
        return this._name
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    get price(): number {
        return this._price;
    }

    set price(value: number) {
        if (value < 0) {
            throw new Error("Le prix ne peut pas être négatif");
        }
        // Arrondir à 2 décimales
        this._price = Math.round(value * 100) / 100;
    }

    get priceWithTax(): number {
        return Math.round(this._price * 1.20 * 100) / 100; // TVA 20%
    }
}

console.log("\n=== 3. Validation et transformation ===");
const product = new Product();
product.name = "  LAPTOP GAMING  ";
product.price = 999.999;

console.log(`Nom stocké: "${product.name}"`);
console.log(`Nom affiché: "${product.displayName}"`);
console.log(`Prix HT: ${product.price}€`);
console.log(`Prix TTC: ${product.priceWithTax}€`);

console.log("\n🎉 Exemples getters et setters terminés!");
