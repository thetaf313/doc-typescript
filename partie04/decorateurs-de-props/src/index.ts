/**
 * Exemple TypeScript pour le projet: decorateurs-de-props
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
// 1. DÉCORATEUR DE VALIDATION
// ============================================

// Décorateur pour valider qu'une propriété n'est pas vide
function NotEmpty(target: any, propertyKey: string) {
    let value: any;
    
    const getter = () => value;
    const setter = (newValue: any) => {
        if (!newValue || (typeof newValue === 'string' && newValue.trim() === '')) {
            throw new Error(`La propriété ${propertyKey} ne peut pas être vide`);
        }
        value = newValue;
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

// Décorateur pour valider la longueur minimale
function MinLength(minLength: number) {
    return function(target: any, propertyKey: string) {
        let value: any;
        
        const getter = () => value;
        const setter = (newValue: any) => {
            if (typeof newValue === 'string' && newValue.length < minLength) {
                throw new Error(`${propertyKey} doit contenir au moins ${minLength} caractères`);
            }
            value = newValue;
        };
        
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

class User {
    @NotEmpty
    public name!: string;
    
    @MinLength(8)
    public password!: string;
    
    public email!: string;
    
    constructor(name: string, password: string, email: string) {
        this.name = name;
        this.password = password;
        this.email = email;
    }
    
    getInfo(): string {
        return `Utilisateur: ${this.name} (${this.email})`;
    }
}

console.log("\n=== 1. Décorateurs de validation ===");

try {
    const user1 = new User("Alice", "secretpassword", "alice@example.com");
    console.log("Utilisateur créé:", user1.getInfo());
    
    // Test validation
    // user1.name = ""; // Erreur !
    // user1.password = "123"; // Erreur !
    
} catch (error: any) {
    console.error("Erreur de validation:", error.message);
}

// ============================================
// 2. DÉCORATEUR DE LOGGING
// ============================================

function LogAccess(target: any, propertyKey: string) {
    let value: any;
    
    const getter = () => {
        console.log(`[LOG] Lecture de la propriété '${propertyKey}': ${value}`);
        return value;
    };
    
    const setter = (newValue: any) => {
        console.log(`[LOG] Modification de la propriété '${propertyKey}': ${value} -> ${newValue}`);
        value = newValue;
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

class Product {
    @LogAccess
    public name!: string;
    
    @LogAccess
    public price!: number;
    
    public description!: string;
    
    constructor(name: string, price: number, description: string) {
        this.name = name;
        this.price = price;
        this.description = description;
    }
    
    updatePrice(newPrice: number): void {
        this.price = newPrice;
    }
}

console.log("\n=== 2. Décorateur de logging ===");

const product = new Product("Laptop", 999, "Ordinateur portable");
console.log("Nom du produit:", product.name);
product.updatePrice(899);
console.log("Nouveau prix:", product.price);

// ============================================
// 3. DÉCORATEUR DE TRANSFORMATION
// ============================================

function Uppercase(target: any, propertyKey: string) {
    let value: any;
    
    const getter = () => value;
    const setter = (newValue: any) => {
        if (typeof newValue === 'string') {
            value = newValue.toUpperCase();
        } else {
            value = newValue;
        }
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

function Trim(target: any, propertyKey: string) {
    let value: any;
    
    const getter = () => value;
    const setter = (newValue: any) => {
        if (typeof newValue === 'string') {
            value = newValue.trim();
        } else {
            value = newValue;
        }
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

class Contact {
    @Uppercase
    @Trim
    public firstName!: string;
    
    @Uppercase
    @Trim
    public lastName!: string;
    
    public email!: string;
    
    constructor(firstName: string, lastName: string, email: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
    }
    
    getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}

console.log("\n=== 3. Décorateurs de transformation ===");

const contact = new Contact("  alice  ", "  johnson  ", "alice@example.com");
console.log("Nom complet transformé:", contact.getFullName());

// ============================================
// 4. DÉCORATEUR DE CACHE
// ============================================

function CacheProperty(target: any, propertyKey: string) {
    const cacheKey = `_${propertyKey}_cache`;
    const timestampKey = `_${propertyKey}_timestamp`;
    const CACHE_DURATION = 5000; // 5 secondes
    
    let value: any;
    
    const getter = () => {
        const now = Date.now();
        const timestamp = target[timestampKey] || 0;
        
        if (now - timestamp > CACHE_DURATION) {
            // Cache expiré, recalculer
            console.log(`[CACHE] Recalcul de ${propertyKey}`);
            target[timestampKey] = now;
        } else {
            console.log(`[CACHE] Valeur en cache pour ${propertyKey}`);
        }
        
        return value;
    };
    
    const setter = (newValue: any) => {
        console.log(`[CACHE] Mise à jour du cache pour ${propertyKey}`);
        value = newValue;
        target[timestampKey] = Date.now();
    };
    
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

class DataProcessor {
    @CacheProperty
    public expensiveResult!: string;
    
    constructor() {
        this.expensiveResult = this.calculateExpensiveResult();
    }
    
    private calculateExpensiveResult(): string {
        console.log("Calcul coûteux en cours...");
        return `Résultat calculé à ${new Date().toISOString()}`;
    }
    
    refreshData(): void {
        this.expensiveResult = this.calculateExpensiveResult();
    }
}

console.log("\n=== 4. Décorateur de cache ===");

const processor = new DataProcessor();
console.log("Premier accès:", processor.expensiveResult);
console.log("Deuxième accès:", processor.expensiveResult);

setTimeout(() => {
    console.log("Accès après expiration:", processor.expensiveResult);
}, 100);

// ============================================
// 5. DÉCORATEUR AVEC MÉTADONNÉES
// ============================================

// Simuler reflect-metadata (version simplifiée)
const metadataStorage = new Map();

function setMetadata(key: string, value: any, target: any, propertyKey?: string) {
    const targetKey = propertyKey ? `${target.constructor.name}.${propertyKey}` : target.name;
    if (!metadataStorage.has(targetKey)) {
        metadataStorage.set(targetKey, new Map());
    }
    metadataStorage.get(targetKey).set(key, value);
}

function getMetadata(key: string, target: any, propertyKey?: string): any {
    const targetKey = propertyKey ? `${target.constructor.name}.${propertyKey}` : target.name;
    const targetMetadata = metadataStorage.get(targetKey);
    return targetMetadata ? targetMetadata.get(key) : undefined;
}

function Required(target: any, propertyKey: string) {
    setMetadata('required', true, target, propertyKey);
}

function MaxLength(length: number) {
    return function(target: any, propertyKey: string) {
        setMetadata('maxLength', length, target, propertyKey);
    };
}

class FormField {
    @Required
    @MaxLength(50)
    public title!: string;
    
    @MaxLength(200)
    public description!: string;
    
    constructor(title: string, description: string) {
        this.title = title;
        this.description = description;
    }
}

function validateObject(obj: any): string[] {
    const errors: string[] = [];
    const prototype = Object.getPrototypeOf(obj);
    
    for (const propertyKey of Object.getOwnPropertyNames(obj)) {
        const isRequired = getMetadata('required', prototype, propertyKey);
        const maxLength = getMetadata('maxLength', prototype, propertyKey);
        const value = obj[propertyKey];
        
        if (isRequired && (!value || value.toString().trim() === '')) {
            errors.push(`${propertyKey} est requis`);
        }
        
        if (maxLength && value && value.toString().length > maxLength) {
            errors.push(`${propertyKey} ne peut pas dépasser ${maxLength} caractères`);
        }
    }
    
    return errors;
}

console.log("\n=== 5. Décorateurs avec métadonnées ===");

const form1 = new FormField("Mon titre", "Description courte");
const form2 = new FormField("", "Description très très très longue qui dépasse largement la limite de caractères autorisée pour ce champ");

console.log("Validation form1:", validateObject(form1));
console.log("Validation form2:", validateObject(form2));

console.log("\n🎉 Exemples décorateurs de propriétés terminés!");

