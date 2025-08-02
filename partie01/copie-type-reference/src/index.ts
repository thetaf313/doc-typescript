// Techniques de copie pour les types de référence

// ======================
// COPIE SUPERFICIELLE (SHALLOW COPY)
// ======================

// Méthode 1: Spread operator
const original = { a: 1, b: { c: 2 } };
const copy1 = { ...original };

console.log("Copie avec spread:");
console.log("original:", original);
console.log("copy1:", copy1);

// Modification du premier niveau
copy1.a = 99;
console.log("Après copy1.a = 99:");
console.log("original.a:", original.a); // 1 (inchangé)
console.log("copy1.a:", copy1.a); // 99

// Modification du niveau imbriqué
copy1.b.c = 88;
console.log("Après copy1.b.c = 88:");
console.log("original.b.c:", original.b.c); // 88 (modifié!)
console.log("copy1.b.c:", copy1.b.c); // 88

// Méthode 2: Object.assign()
const copy2 = Object.assign({}, original);
copy2.b.c = 77;
console.log("\nAvec Object.assign:");
console.log("original.b.c:", original.b.c); // 77 (partagé!)

// ======================
// COPIE AVEC TABLEAUX
// ======================

// Spread pour tableaux
const arr1 = [1, 2, [3, 4]];
const arrCopy1 = [...arr1];

arrCopy1[0] = 99; // Niveau 1: OK
(arrCopy1[2] as number[])[0] = 88; // Niveau 2: partagé!

console.log("\nTableaux:");
console.log("arr1:", arr1); // [1, 2, [88, 4]]
console.log("arrCopy1:", arrCopy1); // [99, 2, [88, 4]]

// Array.from()
const arrCopy2 = Array.from(arr1);
console.log("Array.from:", arrCopy2);

// slice()
const arrCopy3 = arr1.slice();
console.log("slice():", arrCopy3);

// ======================
// COPIE PROFONDE (DEEP COPY)
// ======================

// Méthode 1: JSON.parse/stringify (limitations)
const deepOriginal = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "coding"],
  address: {
    city: "Paris",
    country: "France",
  },
};

const deepCopy1 = JSON.parse(JSON.stringify(deepOriginal));
deepCopy1.address.city = "Lyon";
deepCopy1.hobbies.push("gaming");

console.log("\nCopie profonde JSON:");
console.log("original.address.city:", deepOriginal.address.city); // "Paris"
console.log("copy.address.city:", deepCopy1.address.city); // "Lyon"
console.log("original.hobbies:", deepOriginal.hobbies); // ["reading", "coding"]
console.log("copy.hobbies:", deepCopy1.hobbies); // ["reading", "coding", "gaming"]

// Limitations de JSON
const problematic = {
  fn: () => console.log("hello"),
  date: new Date(),
  undefined: undefined,
  symbol: Symbol("test"),
};

const jsonCopy = JSON.parse(JSON.stringify(problematic));
console.log("\nLimitations JSON:");
console.log("original:", problematic);
console.log("jsonCopy:", jsonCopy); // fn, undefined, symbol perdus

// Méthode 2: Fonction récursive
function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item)) as T;
  }

  const cloned = {} as T;
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }

  return cloned;
}

const deepCopy2 = deepClone(deepOriginal);
deepCopy2.address.country = "Belgium";

console.log("\nCopie récursive:");
console.log("original.address.country:", deepOriginal.address.country); // "France"
console.log("copy.address.country:", deepCopy2.address.country); // "Belgium"

// ======================
// TYPES TYPESCRIPT ET COPIE
// ======================

interface User {
  id: number;
  profile: {
    name: string;
    settings: {
      theme: string;
    };
  };
}

const user: User = {
  id: 1,
  profile: {
    name: "Bob",
    settings: {
      theme: "dark",
    },
  },
};

// Copie typée
const userCopy: User = {
  ...user,
  profile: {
    ...user.profile,
    settings: {
      ...user.profile.settings,
    },
  },
};

userCopy.profile.settings.theme = "light";

console.log("\nCopie typée:");
console.log("user.theme:", user.profile.settings.theme); // "dark"
console.log("userCopy.theme:", userCopy.profile.settings.theme); // "light"

// ======================
// UTILITAIRES MODERNES
// ======================

// structuredClone (Node 17+, browsers modernes)
if (typeof structuredClone !== "undefined") {
  const modernCopy = structuredClone(deepOriginal);
  console.log("\nstructuredClone:", modernCopy);
} else {
  console.log("\nstructuredClone non disponible dans cet environnement");
}
