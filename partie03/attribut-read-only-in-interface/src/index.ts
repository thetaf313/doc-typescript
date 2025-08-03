/**
 * Exemple TypeScript pour le projet: attribut-read-only-in-interface
 *
 * Démonstration des attributs readonly dans les interfaces TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log(
  "🎯 Démarrage du projet TypeScript - Attributs readonly dans interfaces"
);

// ============================================
// 1. INTERFACE AVEC READONLY
// ============================================

interface User {
  readonly id: number;
  readonly email: string;
  name: string;
  age: number;
}

const user: User = {
  id: 1,
  email: "alice@example.com",
  name: "Alice",
  age: 25,
};

console.log("\n=== 1. Interface avec readonly ===");
console.log("Utilisateur:", user);

// user.id = 2;       // ❌ Erreur: Cannot assign to 'id' because it is a read-only property
// user.email = "..."; // ❌ Erreur: Cannot assign to 'email' because it is a read-only property
user.name = "Alice Martin"; // ✅ OK
user.age = 26; // ✅ OK

console.log("Nom modifié:", user.name);

// ============================================
// 2. READONLY AVEC OBJETS IMBRIQUÉS
// ============================================

interface Config {
  readonly app: string;
  readonly database: {
    readonly host: string;
    readonly port: number;
  };
  settings: {
    debug: boolean;
  };
}

const config: Config = {
  app: "MyApp",
  database: {
    host: "localhost",
    port: 5432,
  },
  settings: {
    debug: true,
  },
};

console.log("\n=== 2. Readonly avec objets imbriqués ===");
console.log("Configuration:", config);

// config.app = "NewApp";              // ❌ Erreur: readonly
// config.database.port = 3306;        // ❌ Erreur: readonly
config.settings.debug = false; // ✅ OK

// ============================================
// 3. READONLY AVEC TABLEAUX
// ============================================

interface Article {
  readonly id: number;
  readonly tags: readonly string[];
  title: string;
}

const article: Article = {
  id: 1,
  tags: ["typescript", "javascript", "web"],
  title: "Guide TypeScript",
};

console.log("\n=== 3. Readonly avec tableaux ===");
console.log("Article:", article);

// article.tags.push("react");  // ❌ Erreur: readonly array
// article.tags[0] = "node";    // ❌ Erreur: readonly array
article.title = "Guide TypeScript Avancé"; // ✅ OK

console.log("Titre modifié:", article.title);

console.log("\n🎉 Exemples attributs readonly terminés!");
