/**
 * Exemple TypeScript pour le projet: chainage-optionnel
 *
 * Démonstration du chaînage optionnel (?.) en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Chaînage optionnel");

// ============================================
// 1. CHAÎNAGE OPTIONNEL BASIQUE
// ============================================

interface Profile {
  name: string;
  details?: {
    email?: string;
    phone?: string;
  };
}

const profile1: Profile = {
  name: "Alice",
  details: {
    email: "alice@example.com",
  },
};

const profile2: Profile = {
  name: "Bob",
  // Pas de details
};

console.log("\n=== 1. Chaînage optionnel basique ===");
console.log("Email de Alice:", profile1.details?.email);
console.log("Email de Bob:", profile2.details?.email); // undefined au lieu d'erreur

// ============================================
// 2. CHAÎNAGE AVEC MÉTHODES
// ============================================

interface MathTool {
  operations?: {
    add?: (a: number, b: number) => number;
    multiply?: (a: number, b: number) => number;
  };
}

const math1: MathTool = {
  operations: {
    add: (a, b) => a + b,
  },
};

const math2: MathTool = {};

console.log("\n=== 2. Chaînage avec méthodes ===");
console.log("Addition math1:", math1.operations?.add?.(5, 3));
console.log("Addition math2:", math2.operations?.add?.(5, 3)); // undefined
console.log("Multiplication math1:", math1.operations?.multiply?.(5, 3)); // undefined

// ============================================
// 3. CHAÎNAGE AVEC TABLEAUX
// ============================================

interface Company {
  name: string;
  employees?: {
    name: string;
    department?: string;
  }[];
}

const company1: Company = {
  name: "TechCorp",
  employees: [{ name: "Alice", department: "IT" }, { name: "Bob" }],
};

const company2: Company = {
  name: "StartupCorp",
  // Pas d'employés
};

console.log("\n=== 3. Chaînage avec tableaux ===");
console.log("Premier employé de TechCorp:", company1.employees?.[0]?.name);
console.log(
  "Département du premier employé:",
  company1.employees?.[0]?.department
);
console.log("Premier employé de StartupCorp:", company2.employees?.[0]?.name); // undefined
console.log("Nombre d'employés TechCorp:", company1.employees?.length);
console.log("Nombre d'employés StartupCorp:", company2.employees?.length); // undefined

console.log("\n🎉 Exemples chaînage optionnel terminés!");
