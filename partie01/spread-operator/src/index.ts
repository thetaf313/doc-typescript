// Opérateur spread (...) en TypeScript

// ======================
// SPREAD AVEC TABLEAUX
// ======================

const numbers: number[] = [1, 2, 3];
const moreNumbers: number[] = [4, 5, 6];

// Expansion d'un tableau
console.log("Expansion tableau:");
console.log(...numbers); // 1 2 3

// Fusion de tableaux
const combined: number[] = [...numbers, ...moreNumbers];
console.log("Fusion:", combined); // [1, 2, 3, 4, 5, 6]

// Ajout d'éléments
const withExtra: number[] = [0, ...numbers, 10];
console.log("Avec ajouts:", withExtra); // [0, 1, 2, 3, 10]

// Copie de tableau
const copy: number[] = [...numbers];
copy.push(99);
console.log("Original:", numbers); // [1, 2, 3]
console.log("Copie:", copy); // [1, 2, 3, 99]

// ======================
// SPREAD AVEC OBJETS
// ======================

interface Person {
  name: string;
  age: number;
}

interface PersonLocation {
  city: string;
  country: string;
}

const person: Person = { name: "Absa", age: 25 };
const locationObj: PersonLocation = { city: "Dakar", country: "Senegal" };

// Fusion d'objets
const user: Person & PersonLocation = { ...person, ...locationObj };
console.log("\nFusion objets:", user);

// Surcharge de propriétés
const updated: Person & { status: string } = {
  ...person,
  age: 26,
  status: "active",
};
console.log("Surcharge:", updated);

// Ordre important
// const override1: Person = { age: 99, ...person }; // person.age écrase 99 (erreur TS)
const override2: Person = { ...person, age: 99 }; // 99 écrase person.age
// console.log("Override1:", override1); // age: 25
console.log("Override2:", override2); // age: 99

// ======================
// SPREAD AVEC FONCTIONS
// ======================

function sum(a: number, b: number, c: number): number {
  return a + b + c;
}

const values: [number, number, number] = [10, 20, 30];
console.log("\nFonction avec spread:", sum(...values));

// Math.max avec tableau
const scores: number[] = [85, 92, 78, 96, 88];
console.log("Score max:", Math.max(...scores));
console.log("Score min:", Math.min(...scores));

// ======================
// REST PARAMETERS
// ======================

// Rest dans fonctions
function multiply(factor: number, ...numbers: number[]): number[] {
  return numbers.map((n) => n * factor);
}

console.log("\nRest parameters:");
console.log(multiply(2, 1, 2, 3)); // [2, 4, 6]
console.log(multiply(3, 5, 10)); // [15, 30]

// Rest dans destructuration
const [first, second, ...rest]: [number, number, ...number[]] = [1, 2, 3, 4, 5];
console.log("Destructuration rest:");
console.log("first:", first); // 1
console.log("second:", second); // 2
console.log("rest:", rest); // [3, 4, 5]

const {
  name: userName,
  ...others
}: { name: string; age: number; city: string } = {
  name: "Bob",
  age: 30,
  city: "Lyon",
};
console.log("userName:", userName); // "Bob"
console.log("others:", others); // { age: 30, city: "Lyon" }

// ======================
// SPREAD AVEC TYPES
// ======================

interface BaseConfig {
  debug: boolean;
  version: string;
}

interface DatabaseConfig {
  host: string;
  port: number;
}

// Fusion typée
const baseConfig: BaseConfig = { debug: true, version: "1.0" };
const dbConfig: DatabaseConfig = { host: "localhost", port: 5432 };

const fullConfig = { ...baseConfig, ...dbConfig };
// Type inféré: BaseConfig & DatabaseConfig

console.log("\nConfig typée:", fullConfig);

// ======================
// SPREAD CONDITIONNEL
// ======================

const includeExtra: boolean = true;
const config: { name: string; extra?: string } = {
  name: "App",
  ...(includeExtra && { extra: "data" }),
};

console.log("Spread conditionnel:", config);

// ======================
// SPREAD AVEC TABLEAUX TYPÉS
// ======================

type Status = "pending" | "approved" | "rejected";
const statuses1: Status[] = ["pending", "approved"];
const statuses2: Status[] = ["rejected"];

const allStatuses: Status[] = [...statuses1, ...statuses2];
console.log("Statuses typés:", allStatuses);

// ======================
// PERFORMANCE ET LIMITATIONS
// ======================

interface NestedData {
  data: { count: number };
  items: number[];
}

// Spread est superficiel
const nested: NestedData = {
  data: { count: 1 },
  items: [1, 2, 3],
};

const spreadNested: NestedData = { ...nested };
spreadNested.data.count = 99; // Modifie l'original!

console.log("\nLimitation spread:");
console.log("Original count:", nested.data.count); // 99
console.log("Spread count:", spreadNested.data.count); // 99

// Vraie copie profonde nécessaire pour objets imbriqués
const deepCopy: NestedData = {
  ...nested,
  data: { ...nested.data },
  items: [...nested.items],
};

deepCopy.data.count = 42;
console.log("Après copie profonde:");
console.log("Original count:", nested.data.count); // 99
console.log("Deep copy count:", deepCopy.data.count); // 42
