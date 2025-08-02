/**
 * Exemple TypeScript pour le projet: enum
 *
 * Démonstration des énumérations en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Enum");

// ============================================
// 1. ENUM NUMÉRIQUE SIMPLE
// ============================================

enum Status {
  Pending,
  Approved,
  Rejected,
}

console.log("\n=== 1. Enum numérique ===");
console.log(`Pending: ${Status.Pending}`);
console.log(`Approved: ${Status.Approved}`);
console.log(`Rejected: ${Status.Rejected}`);

// ============================================
// 2. ENUM STRING
// ============================================

enum Color {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

console.log("\n=== 2. Enum string ===");
console.log(`Rouge: ${Color.Red}`);
console.log(`Vert: ${Color.Green}`);
console.log(`Bleu: ${Color.Blue}`);

// ============================================
// 3. UTILISATION PRATIQUE
// ============================================

function getStatusMessage(status: Status): string {
  switch (status) {
    case Status.Pending:
      return "En attente";
    case Status.Approved:
      return "Approuvé";
    case Status.Rejected:
      return "Rejeté";
    default:
      return "Statut inconnu";
  }
}

console.log("\n=== 3. Utilisation pratique ===");
console.log(getStatusMessage(Status.Pending));
console.log(getStatusMessage(Status.Approved));

console.log("\n🎉 Exemples enum terminés!");
