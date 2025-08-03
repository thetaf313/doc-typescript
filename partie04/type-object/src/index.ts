/**
 * Exemple TypeScript pour le projet: type-object
 * 
 * Démonstration du type object en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Type object");

// ============================================
// 1. TYPE OBJECT BASIQUE
// ============================================

// Le type 'object' représente tout ce qui n'est pas primitif
function processObject(obj: object): string {
    // On peut vérifier que c'est un objet, mais on ne peut pas accéder aux propriétés
    console.log("Type:", typeof obj);
    console.log("Est un objet:", obj instanceof Object);
    
    return JSON.stringify(obj);
}

// Exemples d'objets
const user = { name: "Alice", age: 30 };
const numbers = [1, 2, 3, 4, 5];
const date = new Date();

console.log("\n=== 1. Type object basique ===");
console.log("User:", processObject(user));
console.log("Array:", processObject(numbers));
console.log("Date:", processObject(date));

// Ces valeurs ne sont PAS des objets (TypeError si on les passe)
// processObject("string"); // Erreur !
// processObject(42); // Erreur !
// processObject(true); // Erreur !

// ============================================
// 2. OBJECT VS {} VS OBJECT (UTILITAIRE)
// ============================================

// {} accepte tout sauf null et undefined
function acceptsEmptyObject(value: {}): string {
    return `Valeur reçue: ${value}`;
}

// object n'accepte que les objets (pas les primitifs)
function acceptsObject(value: object): string {
    return `Objet reçu: ${JSON.stringify(value)}`;
}

// Object (constructor) - généralement à éviter
function acceptsObjectConstructor(value: Object): string {
    return `Object constructor: ${value}`;
}

console.log("\n=== 2. Différences object vs {} vs Object ===");

// {} accepte les primitifs aussi
console.log("Empty object avec string:", acceptsEmptyObject("test"));
console.log("Empty object avec number:", acceptsEmptyObject(42));
console.log("Empty object avec object:", acceptsEmptyObject({ key: "value" }));

// object n'accepte que les vrais objets
console.log("Object avec objet:", acceptsObject({ key: "value" }));
console.log("Object avec array:", acceptsObject([1, 2, 3]));

// ============================================
// 3. RECORD<K, V> - TYPE D'OBJET GÉNÉRIQUE
// ============================================

// Record<K, V> définit un objet avec des clés de type K et des valeurs de type V
type UserRoles = Record<string, string>;
type NumberDictionary = Record<string, number>;
type BooleanSettings = Record<string, boolean>;

const roles: UserRoles = {
    "admin": "Administrateur",
    "user": "Utilisateur",
    "guest": "Invité"
};

const scores: NumberDictionary = {
    "math": 95,
    "science": 87,
    "history": 92
};

const settings: BooleanSettings = {
    "darkMode": true,
    "notifications": false,
    "autoSave": true
};

function printRecord<K extends string | number | symbol, V>(
    record: Record<K, V>,
    title: string
): void {
    console.log(`\n${title}:`);
    for (const [key, value] of Object.entries(record)) {
        console.log(`  ${key}: ${value}`);
    }
}

console.log("\n=== 3. Record<K, V> ===");
printRecord(roles, "Rôles utilisateur");
printRecord(scores, "Scores");
printRecord(settings, "Paramètres");

// ============================================
// 4. OBJETS AVEC INDEX SIGNATURES
// ============================================

// Index signature - clés string, valeurs any
interface FlexibleObject {
    [key: string]: any;
}

// Index signature avec contraintes
interface StringDictionary {
    [key: string]: string;
}

interface NumberedItems {
    [index: number]: string;
}

const flexible: FlexibleObject = {
    name: "Alice",
    age: 30,
    isActive: true,
    hobbies: ["reading", "coding"]
};

const dictionary: StringDictionary = {
    "hello": "bonjour",
    "goodbye": "au revoir",
    "thank you": "merci"
};

const items: NumberedItems = {
    0: "first",
    1: "second",
    2: "third"
};

console.log("\n=== 4. Index signatures ===");
console.log("Objet flexible:", flexible);
console.log("Dictionnaire:", dictionary);
console.log("Items numérotés:", items);

// Accès dynamique aux propriétés
const key = "name";
console.log(`Accès dynamique à ${key}:`, flexible[key]);

// ============================================
// 5. OBJECT UTILITIES (KEYOF, TYPEOF, ETC.)
// ============================================

interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

// keyof pour obtenir les clés d'un type
type UserKeys = keyof User; // "id" | "name" | "email" | "isActive"

// typeof pour obtenir le type d'une valeur
const sampleUser: User = {
    id: 1,
    name: "Bob",
    email: "bob@example.com",
    isActive: true
};

type SampleUserType = typeof sampleUser; // équivalent à User

// Fonction générique qui utilise keyof
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// Fonction pour mettre à jour une propriété
function updateProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
    return { ...obj, [key]: value };
}

console.log("\n=== 5. Object utilities ===");

console.log("ID utilisateur:", getProperty(sampleUser, "id"));
console.log("Nom utilisateur:", getProperty(sampleUser, "name"));

const updatedUser = updateProperty(sampleUser, "isActive", false);
console.log("Utilisateur original:", sampleUser);
console.log("Utilisateur modifié:", updatedUser);

// ============================================
// 6. PARTIAL, REQUIRED, PICK, OMIT
// ============================================

// Partial - toutes les propriétés deviennent optionnelles
function updateUser(user: User, updates: Partial<User>): User {
    return { ...user, ...updates };
}

// Pick - sélectionner certaines propriétés
type UserBasicInfo = Pick<User, "id" | "name">;

// Omit - exclure certaines propriétés
type UserWithoutId = Omit<User, "id">;

// Required - toutes les propriétés deviennent obligatoires
interface OptionalUser {
    id?: number;
    name?: string;
    email?: string;
}

type CompleteUser = Required<OptionalUser>;

console.log("\n=== 6. Utility types ===");

const partialUpdate = updateUser(sampleUser, { name: "Robert" });
console.log("Mise à jour partielle:", partialUpdate);

const basicInfo: UserBasicInfo = { id: 1, name: "Alice" };
console.log("Info basique:", basicInfo);

const userWithoutId: UserWithoutId = {
    name: "Charlie",
    email: "charlie@example.com",
    isActive: true
};
console.log("User sans ID:", userWithoutId);

console.log("\n🎉 Exemples type object terminés!");

