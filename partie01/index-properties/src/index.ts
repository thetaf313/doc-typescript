// Propriétés d'index et accès dynamique en TypeScript

// ======================
// ACCÈS BASIQUE AUX PROPRIÉTÉS
// ======================

interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
};

// Accès direct
console.log("Accès direct:");
console.log("user.name:", user.name);

// Accès par index (bracket notation)
const propertyName: keyof User = "name";
console.log("user[propertyName]:", user[propertyName]);

// Accès dynamique
const dynamicKey: string = "email";
console.log("user[dynamicKey]:", user[dynamicKey as keyof User]);

// ======================
// INDEX SIGNATURES
// ======================

// Interface avec signature d'index
interface StringDictionary {
  [key: string]: string;
}

const translations: StringDictionary = {
  hello: "bonjour",
  goodbye: "au revoir",
  thank_you: "merci",
};

console.log("\nDictionnaire de chaînes:");
console.log("translations.hello:", translations.hello);
console.log("translations['goodbye']:", translations["goodbye"]);

// Ajouter dynamiquement
const newKey: string = "please";
translations[newKey] = "s'il vous plaît";
console.log("translations.please:", translations.please);

// ======================
// INDEX AVEC TYPES MIXTES
// ======================

interface MixedData {
  [key: string]: string | number | boolean;
  // Propriétés spécifiques (doivent correspondre au type d'index)
  name: string;
  age: number;
  active: boolean;
}

const userData: MixedData = {
  name: "Bob",
  age: 30,
  active: true,
  city: "Paris", // string
  score: 95, // number
  verified: false, // boolean
};

console.log("\nDonnées mixtes:");
console.log("userData.name:", userData.name);
console.log("userData['city']:", userData["city"]);

// ======================
// KEYOF ET ACCÈS TYPÉ
// ======================

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

const product: Product = {
  id: 1,
  name: "Laptop",
  price: 999,
  category: "Electronics",
};

// Fonction typée pour accéder aux propriétés
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

console.log("\nAccès typé avec keyof:");
console.log("getProperty(product, 'name'):", getProperty(product, "name"));
console.log("getProperty(product, 'price'):", getProperty(product, "price"));

// Itération sur les clés
const productKeys: (keyof Product)[] = ["id", "name", "price", "category"];
console.log("\nItération sur les propriétés:");
productKeys.forEach((key) => {
  console.log(`${key}: ${product[key]}`);
});

// ======================
// RECORD TYPE
// ======================

type Status = "pending" | "approved" | "rejected";
type StatusInfo = Record<Status, string>;

const statusMessages: StatusInfo = {
  pending: "En attente de validation",
  approved: "Approuvé avec succès",
  rejected: "Rejeté pour non-conformité",
};

console.log("\nRecord type:");
const currentStatus: Status = "approved";
console.log(`Status ${currentStatus}:`, statusMessages[currentStatus]);

// ======================
// MAPPED TYPES
// ======================

type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};

type OptionalUser = {
  [K in keyof User]?: User[K];
};

const readonlyUser: ReadonlyUser = {
  id: 2,
  name: "Charlie",
  email: "charlie@example.com",
};

// readonlyUser.name = "David"; // Erreur: propriété en lecture seule

const partialUser: OptionalUser = {
  name: "Diana",
  // id et email optionnels
};

console.log("\nMapped types:");
console.log("readonlyUser:", readonlyUser);
console.log("partialUser:", partialUser);

// ======================
// ACCÈS CONDITIONNEL
// ======================

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

function getDataProperty<T, K extends keyof T>(
  response: ApiResponse<T>,
  key: K
): T[K] | undefined {
  return response.data?.[key];
}

const userResponse: ApiResponse<User> = {
  data: { id: 3, name: "Eve", email: "eve@example.com" },
  status: 200,
  message: "Success",
};

console.log("\nAccès conditionnel:");
console.log("User name:", getDataProperty(userResponse, "name"));
console.log("User email:", getDataProperty(userResponse, "email"));

// ======================
// VALIDATION DYNAMIQUE
// ======================

function hasProperty<T extends Record<string, any>>(
  obj: T,
  prop: string
): boolean {
  return prop in obj;
}

function getPropertySafely<T extends Record<string, any>>(
  obj: T,
  prop: string
): any {
  if (hasProperty(obj, prop)) {
    return obj[prop];
  }
  return undefined;
}

console.log("\nValidation dynamique:");
console.log(
  "getPropertySafely(user, 'name'):",
  getPropertySafely(user, "name")
);
console.log(
  "getPropertySafely(user, 'invalid'):",
  getPropertySafely(user, "invalid")
);

// ======================
// OBJECT KEYS ET TYPES
// ======================

// Fonction utilitaire typée
function getObjectKeys<T extends Record<string, any>>(obj: T): string[] {
  return Object.keys(obj);
}

function getObjectEntries<T extends Record<string, any>>(
  obj: T
): [string, any][] {
  return getObjectKeys(obj).map((key) => [key, obj[key]]);
}

console.log("\nObject keys typés:");
const userKeys = getObjectKeys(user);
console.log("User keys:", userKeys);

const userEntries = getObjectEntries(user);
console.log("User entries:");
userEntries.forEach(([key, value]) => {
  console.log(`  ${key}: ${value}`);
});

// ======================
// HANDLERS D'ÉVÉNEMENTS
// ======================

interface EventHandlers {
  onClick?: () => void;
  onSubmit?: () => void;
  onLoad?: () => void;
}

const handlers: EventHandlers = {
  onClick: () => console.log("Clicked!"),
  onSubmit: () => console.log("Submitted!"),
  onLoad: () => console.log("Loaded!"),
};

console.log("\nEvent handlers:");
console.log("Available handlers:", Object.keys(handlers));

// Exécuter un handler
const eventName: keyof EventHandlers = "onClick";
if (handlers[eventName]) {
  handlers[eventName]!();
}

// ======================
// PROXY ET ACCÈS DYNAMIQUE
// ======================

interface Config {
  apiUrl: string;
  timeout: number;
  debug: boolean;
}

const defaultConfig: Config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  debug: false,
};

// Proxy pour logging des accès
const configProxy = new Proxy(defaultConfig, {
  get(target, prop) {
    console.log(`Accès à la propriété: ${String(prop)}`);
    return (target as any)[prop];
  },
  set(target, prop, value) {
    console.log(`Modification de ${String(prop)}: ${value}`);
    (target as any)[prop] = value;
    return true;
  },
});

console.log("\nProxy pour logging:");
console.log("Config URL:", configProxy.apiUrl);
configProxy.debug = true;
