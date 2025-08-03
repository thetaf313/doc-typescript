/**
 * Exemple TypeScript pour le projet: attribut-en-read-only
 *
 * Démonstration des attributs en lecture seule (readonly) en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Attributs readonly");

// ============================================
// 1. PROPRIÉTÉS READONLY DANS LES CLASSES
// ============================================

class Person {
  readonly id: number;
  readonly birthDate: Date;
  public name: string;

  constructor(id: number, name: string, birthDate: Date) {
    this.id = id; // OK, assignation dans le constructeur
    this.birthDate = birthDate; // OK, assignation dans le constructeur
    this.name = name;
  }

  updateName(newName: string): void {
    this.name = newName; // OK, name n'est pas readonly
    // this.id = 999; // Erreur ! id est readonly
    // this.birthDate = new Date(); // Erreur ! birthDate est readonly
  }

  getAge(): number {
    const today = new Date();
    return today.getFullYear() - this.birthDate.getFullYear();
  }
}

console.log("\n=== 1. Propriétés readonly dans les classes ===");
const person = new Person(1, "Alice", new Date("1990-05-15"));
console.log("ID:", person.id);
console.log("Nom:", person.name);
console.log("Âge:", person.getAge());

person.updateName("Alice Smith");
console.log("Nouveau nom:", person.name);

// ============================================
// 2. READONLY AVEC INTERFACES
// ============================================

interface ReadonlyUser {
  readonly id: number;
  readonly email: string;
  name: string; // Modifiable
}

function createUser(id: number, email: string, name: string): ReadonlyUser {
  return { id, email, name };
}

function updateUserName(user: ReadonlyUser, newName: string): ReadonlyUser {
  // user.id = 999; // Erreur ! readonly
  // user.email = "new@email.com"; // Erreur ! readonly

  // Retourner un nouvel objet avec le nom modifié
  return { ...user, name: newName };
}

console.log("\n=== 2. Readonly avec interfaces ===");
const user = createUser(1, "alice@example.com", "Alice");
console.log("Utilisateur original:", user);

const updatedUser = updateUserName(user, "Alice Johnson");
console.log("Utilisateur mis à jour:", updatedUser);

// ============================================
// 3. READONLY AVEC TABLEAUX ET UTILITAIRES
// ============================================

// Tableau readonly
const scores: readonly number[] = [85, 92, 78, 96];
console.log("\n=== 3. Tableaux readonly ===");
console.log("Scores:", scores);
console.log("Premier score:", scores[0]);
// scores.push(88); // Erreur ! readonly array
// scores[0] = 90; // Erreur ! readonly

// Utilisation du type utilitaire Readonly
interface Config {
  apiUrl: string;
  timeout: number;
  retries: number;
}

const config: Readonly<Config> = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
};

console.log("Configuration:", config);
// config.timeout = 10000; // Erreur ! Readonly

// Fonction qui garantit l'immutabilité
function processConfig(cfg: Readonly<Config>): string {
  return `API: ${cfg.apiUrl}, Timeout: ${cfg.timeout}ms`;
}

console.log("Config processing:", processConfig(config));

console.log("\n🎉 Exemples attributs readonly terminés!");
