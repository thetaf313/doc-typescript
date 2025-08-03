/**
 * Exemple TypeScript pour le projet: constructeur-methode-this
 * 
 * Démonstration des constructeurs et du mot-clé this en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Constructeur et this");

// ============================================
// 1. THIS DANS LES CONSTRUCTEURS
// ============================================

class User {
    private id: number;
    private name: string;
    private email: string;

    constructor(id: number, name: string, email: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        console.log(`User créé: ${this.getDisplayName()}`);
    }

    getDisplayName(): string {
        return `${this.name} (${this.email})`;
    }

    getId(): number {
        return this.id;
    }

    updateEmail(newEmail: string): this {
        this.email = newEmail;
        return this; // Retourne this pour le chaînage
    }

    updateName(newName: string): this {
        this.name = newName;
        return this;
    }
}

console.log("\n=== 1. This dans les constructeurs ===");
const user = new User(1, "Alice", "alice@example.com");
console.log("User ID:", user.getId());

// Chaînage de méthodes grâce au retour de this
user.updateName("Alice Smith").updateEmail("alice.smith@example.com");
console.log("Après mise à jour:", user.getDisplayName());

// ============================================
// 2. THIS AVEC FONCTIONS FLÉCHÉES
// ============================================

class EventHandler {
    private eventCount: number = 0;

    constructor(private name: string) {}

    // Méthode traditionnelle - this peut être perdu
    handleEventTraditional() {
        this.eventCount++;
        console.log(`${this.name}: Event ${this.eventCount} handled (traditional)`);
    }

    // Fonction fléchée - this est lié au contexte de la classe
    handleEventArrow = () => {
        this.eventCount++;
        console.log(`${this.name}: Event ${this.eventCount} handled (arrow)`);
    }

    getEventCount(): number {
        return this.eventCount;
    }
}

console.log("\n=== 2. This avec fonctions fléchées ===");
const handler = new EventHandler("MyHandler");

// Appel direct - les deux fonctionnent
handler.handleEventTraditional();
handler.handleEventArrow();

// Simulation de callback - seule la fonction fléchée garde le bon this
const traditionalCallback = handler.handleEventTraditional;
const arrowCallback = handler.handleEventArrow;

try {
    // traditionalCallback(); // ❌ Erreur: this est undefined
    console.log("Traditional callback would fail");
} catch (e) {
    console.log("Traditional callback error:", (e as Error).message);
}

arrowCallback(); // ✅ Fonctionne car this est lié
console.log("Total events:", handler.getEventCount());

// ============================================
// 3. THIS AVEC HÉRITAGE
// ============================================

class Animal {
    constructor(protected name: string) {
        this.initialize();
    }

    // Méthode appelée dans le constructeur
    protected initialize(): void {
        console.log(`Animal ${this.name} initialized`);
        this.makeSound(); // Appel polymorphe
    }

    makeSound(): void {
        console.log(`${this.name} makes a generic sound`);
    }

    introduce(): this {
        console.log(`Hello, I'm ${this.name}`);
        return this;
    }
}

class Dog extends Animal {
    private breed: string;

    constructor(name: string, breed: string) {
        super(name); // Appelle le constructeur parent
        this.breed = breed;
        console.log(`Dog breed set to: ${this.breed}`);
    }

    // Override de la méthode appelée dans le constructeur parent
    override makeSound(): void {
        console.log(`${this.name} barks: Woof!`);
    }

    override introduce(): this {
        super.introduce(); // Appelle la méthode parent
        console.log(`I'm a ${this.breed}`);
        return this;
    }

    fetch(): this {
        console.log(`${this.name} fetches the ball`);
        return this;
    }
}

console.log("\n=== 3. This avec héritage ===");
const dog = new Dog("Rex", "Golden Retriever");

// Chaînage avec héritage
dog.introduce().fetch();

// This binding et callbacks sécurisés
class Calculator {
    private result: number = 0;

    constructor() {
        // Bind explicite pour s'assurer que this est correct
        this.add = this.add.bind(this);
        this.multiply = this.multiply.bind(this);
    }

    add(value: number): this {
        this.result += value;
        return this;
    }

    multiply(value: number): this {
        this.result *= value;
        return this;
    }

    getResult(): number {
        return this.result;
    }

    reset(): this {
        this.result = 0;
        return this;
    }
}

console.log("\n=== 4. This binding sécurisé ===");
const calc = new Calculator();

// Même avec extraction de méthodes, this fonctionne grâce au bind
const addMethod = calc.add;
const multiplyMethod = calc.multiply;

calc.add(10).multiply(2);
console.log("Result after chaining:", calc.getResult());

// Ces méthodes extraites fonctionnent grâce au bind dans le constructeur
addMethod(5);
multiplyMethod(3);
console.log("Result after extracted methods:", calc.getResult());

console.log("\n🎉 Exemples constructeur et this terminés!");
