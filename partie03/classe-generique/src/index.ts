/**
 * Exemple TypeScript pour le projet: classe-generique
 * 
 * Démonstration des classes génériques en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Classes génériques");

// ============================================
// 1. CLASSE GÉNÉRIQUE SIMPLE
// ============================================

class Container<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    get(index: number): T | undefined {
        return this.items[index];
    }

    getAll(): T[] {
        return [...this.items];
    }

    size(): number {
        return this.items.length;
    }
}

console.log("\n=== 1. Classe générique simple ===");
const stringContainer = new Container<string>();
stringContainer.add("Hello");
stringContainer.add("World");

const numberContainer = new Container<number>();
numberContainer.add(1);
numberContainer.add(2);
numberContainer.add(3);

console.log("String container:", stringContainer.getAll());
console.log("Number container:", numberContainer.getAll());
console.log("First string:", stringContainer.get(0));
console.log("Container size:", numberContainer.size());

// ============================================
// 2. CLASSE GÉNÉRIQUE AVEC CONTRAINTES
// ============================================

interface Identifiable {
    id: number;
}

class Repository<T extends Identifiable> {
    private items: T[] = [];

    save(item: T): void {
        const existingIndex = this.items.findIndex(existing => existing.id === item.id);
        if (existingIndex >= 0) {
            this.items[existingIndex] = item;
        } else {
            this.items.push(item);
        }
    }

    findById(id: number): T | undefined {
        return this.items.find(item => item.id === id);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

interface User extends Identifiable {
    name: string;
    email: string;
}

interface Product extends Identifiable {
    name: string;
    price: number;
}

console.log("\n=== 2. Classe générique avec contraintes ===");
const userRepo = new Repository<User>();
const productRepo = new Repository<Product>();

userRepo.save({ id: 1, name: "Alice", email: "alice@example.com" });
userRepo.save({ id: 2, name: "Bob", email: "bob@example.com" });

productRepo.save({ id: 1, name: "Laptop", price: 999 });
productRepo.save({ id: 2, name: "Mouse", price: 25 });

console.log("Users:", userRepo.getAll());
console.log("Products:", productRepo.getAll());
console.log("User with ID 1:", userRepo.findById(1));

// ============================================
// 3. CLASSE GÉNÉRIQUE AVEC MULTIPLE TYPES
// ============================================

class KeyValueStore<K, V> {
    private store: Map<K, V> = new Map();

    set(key: K, value: V): void {
        this.store.set(key, value);
    }

    get(key: K): V | undefined {
        return this.store.get(key);
    }

    has(key: K): boolean {
        return this.store.has(key);
    }

    delete(key: K): boolean {
        return this.store.delete(key);
    }

    getKeys(): K[] {
        return Array.from(this.store.keys());
    }

    getValues(): V[] {
        return Array.from(this.store.values());
    }
}

console.log("\n=== 3. Classe générique avec multiple types ===");
const stringNumberStore = new KeyValueStore<string, number>();
stringNumberStore.set("age", 25);
stringNumberStore.set("score", 100);

const numberUserStore = new KeyValueStore<number, User>();
numberUserStore.set(1, { id: 1, name: "Charlie", email: "charlie@example.com" });

console.log("Age:", stringNumberStore.get("age"));
console.log("Score:", stringNumberStore.get("score"));
console.log("User 1:", numberUserStore.get(1));
console.log("String keys:", stringNumberStore.getKeys());
console.log("Has age:", stringNumberStore.has("age"));

console.log("\n🎉 Exemples classes génériques terminés!");
