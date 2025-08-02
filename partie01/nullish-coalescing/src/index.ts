// Opérateur nullish coalescing (??) en TypeScript

// ======================
// DIFFÉRENCE ?? vs ||
// ======================

const value1: string | null | undefined = null;
const value2: string | null | undefined = undefined;
const value3: string | null | undefined = "";
const value4: string | null | undefined = "Hello";
const value5: number | null | undefined = 0;
const value6: boolean | null | undefined = false;

console.log("Comparaison ?? vs ||:");

// Avec l'opérateur ||
console.log("|| (OR logique):");
console.log("null || 'default':", value1 || "default"); // "default"
console.log("undefined || 'default':", value2 || "default"); // "default"
console.log("'' || 'default':", value3 || "default"); // "default" (!)
console.log("'Hello' || 'default':", value4 || "default"); // "Hello"
console.log("0 || 42:", value5 || 42); // 42 (!)
console.log("false || true:", value6 || true); // true (!)

// Avec l'opérateur ?? (nullish coalescing)
console.log("\n?? (Nullish coalescing):");
console.log("null ?? 'default':", value1 ?? "default"); // "default"
console.log("undefined ?? 'default':", value2 ?? "default"); // "default"
console.log("'' ?? 'default':", value3 ?? "default"); // "" (conservé!)
console.log("'Hello' ?? 'default':", value4 ?? "default"); // "Hello"
console.log("0 ?? 42:", value5 ?? 42); // 0 (conservé!)
console.log("false ?? true:", value6 ?? true); // false (conservé!)

// ======================
// UTILISATIONS PRATIQUES
// ======================

interface UserConfig {
  name?: string;
  theme?: string;
  notifications?: boolean;
  maxItems?: number;
}

const userConfig: UserConfig = {
  name: "Alice",
  notifications: false,
  maxItems: 0,
  // theme manquant
};

// Configuration avec valeurs par défaut
const finalConfig = {
  name: userConfig.name ?? "Guest",
  theme: userConfig.theme ?? "light",
  notifications: userConfig.notifications ?? true,
  maxItems: userConfig.maxItems ?? 10,
};

console.log("\nConfiguration avec ??:");
console.log("finalConfig:", finalConfig);
// { name: "Alice", theme: "light", notifications: false, maxItems: 0 }

// Comparaison avec ||
const configWithOr = {
  name: userConfig.name || "Guest",
  theme: userConfig.theme || "light",
  notifications: userConfig.notifications || true, // Problème: false devient true!
  maxItems: userConfig.maxItems || 10, // Problème: 0 devient 10!
};

console.log("Configuration avec ||:");
console.log("configWithOr:", configWithOr);
// { name: "Alice", theme: "light", notifications: true, maxItems: 10 }

// ======================
// CHAÎNAGE AVEC ?.
// ======================

interface ApiResponse {
  data?: {
    user?: {
      profile?: {
        avatar?: string;
      };
    };
  };
}

const response1: ApiResponse = {
  data: {
    user: {
      profile: {
        avatar: "avatar.jpg",
      },
    },
  },
};

const response2: ApiResponse = {
  data: {
    user: {},
  },
};

const response3: ApiResponse = {};

// Chaînage optionnel + nullish coalescing
const avatar1: string = response1.data?.user?.profile?.avatar ?? "default.jpg";
const avatar2: string = response2.data?.user?.profile?.avatar ?? "default.jpg";
const avatar3: string = response3.data?.user?.profile?.avatar ?? "default.jpg";

console.log("\nChaînage optionnel + nullish coalescing:");
console.log("avatar1:", avatar1); // "avatar.jpg"
console.log("avatar2:", avatar2); // "default.jpg"
console.log("avatar3:", avatar3); // "default.jpg"

// ======================
// AVEC FONCTIONS
// ======================

function getUserName(id?: number): string | null {
  if (id === 1) return "Alice";
  if (id === 2) return "";
  return null;
}

const userName1: string = getUserName(1) ?? "Anonymous";
const userName2: string = getUserName(2) ?? "Anonymous";
const userName3: string = getUserName(3) ?? "Anonymous";

console.log("\nAvec fonctions:");
console.log("userName1:", userName1); // "Alice"
console.log("userName2:", userName2); // "" (chaîne vide conservée)
console.log("userName3:", userName3); // "Anonymous"

// ======================
// ASSIGNATION NULLISH (??=)
// ======================

interface Settings {
  apiUrl?: string;
  timeout?: number;
  retries?: number;
}

const settings: Settings = {
  apiUrl: "https://api.example.com",
  // timeout et retries manquants
};

// Assignation nullish - assigne seulement si null ou undefined
settings.timeout ??= 5000;
settings.retries ??= 3;
settings.apiUrl ??= "https://fallback.com"; // Ne sera pas assigné car apiUrl existe

console.log("\nAssignation nullish (??=):");
console.log("settings:", settings);
// { apiUrl: "https://api.example.com", timeout: 5000, retries: 3 }

// ======================
// TYPES STRICTS
// ======================

type DatabaseConfig = {
  host: string;
  port?: number;
  ssl?: boolean;
  poolSize?: number;
};

function createDatabaseConfig(
  userConfig: Partial<DatabaseConfig>
): DatabaseConfig {
  return {
    host: userConfig.host ?? "localhost",
    port: userConfig.port ?? 5432,
    ssl: userConfig.ssl ?? false,
    poolSize: userConfig.poolSize ?? 10,
  };
}

const dbConfig1: DatabaseConfig = createDatabaseConfig({
  host: "prod.db.com",
  ssl: true,
});

const dbConfig2: DatabaseConfig = createDatabaseConfig({});

console.log("\nTypes stricts:");
console.log("dbConfig1:", dbConfig1);
console.log("dbConfig2:", dbConfig2);

// ======================
// VALIDATION D'ENTRÉE
// ======================

function processInput(input: string | null | undefined): string {
  // Validation avec nullish coalescing
  const cleanInput: string = input?.trim() ?? "";

  if (cleanInput === "") {
    return "Entrée vide ou invalide";
  }

  return `Traitement de: ${cleanInput}`;
}

console.log("\nValidation d'entrée:");
console.log(processInput("  Hello  ")); // "Traitement de: Hello"
console.log(processInput("")); // "Entrée vide ou invalide"
console.log(processInput(null)); // "Entrée vide ou invalide"
console.log(processInput(undefined)); // "Entrée vide ou invalide"

// ======================
// GESTION D'ERREURS
// ======================

interface ErrorResponse {
  message?: string;
  code?: number;
  details?: string;
}

function handleError(error: ErrorResponse): string {
  const message: string = error.message ?? "Erreur inconnue";
  const code: number = error.code ?? 500;
  const details: string = error.details ?? "Aucun détail disponible";

  return `[${code}] ${message} - ${details}`;
}

console.log("\nGestion d'erreurs:");
console.log(handleError({ message: "Not found", code: 404 }));
console.log(handleError({}));
console.log(handleError({ message: "", code: 0 })); // Conserve les valeurs falsy
