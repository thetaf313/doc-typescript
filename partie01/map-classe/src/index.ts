/**
 * Exemple TypeScript pour le projet: map-classe
 *
 * Démonstration de la classe Map en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Classe Map");

// ============================================
// 1. MAP BASIQUE - CRÉATION ET AJOUT
// ============================================

const userAges = new Map<string, number>();
userAges.set("Alice", 25);
userAges.set("Bob", 30);
userAges.set("Charlie", 35);

console.log("\n=== 1. Map basique ===");
console.log("Taille de la Map:", userAges.size);
console.log("Âge d'Alice:", userAges.get("Alice"));
console.log("Bob existe?", userAges.has("Bob"));

// ============================================
// 2. MAP AVEC OBJETS COMME CLÉS
// ============================================

interface User {
  id: number;
  name: string;
}

const user1: User = { id: 1, name: "Alice" };
const user2: User = { id: 2, name: "Bob" };

const userPermissions = new Map<User, string[]>();
userPermissions.set(user1, ["read", "write"]);
userPermissions.set(user2, ["read"]);

console.log("\n=== 2. Map avec objets comme clés ===");
console.log("Permissions d'Alice:", userPermissions.get(user1));
console.log("Permissions de Bob:", userPermissions.get(user2));

// ============================================
// 3. ITÉRATION SUR UNE MAP
// ============================================

const scores = new Map([
  ["Math", 18],
  ["Français", 16],
  ["Histoire", 15],
]);

console.log("\n=== 3. Itération sur une Map ===");

// Méthode forEach
scores.forEach((note, matiere) => {
  console.log(`${matiere}: ${note}/20`);
});

// Méthode for...of
console.log("\nAvec for...of:");
for (const [matiere, note] of scores) {
  console.log(`${matiere} -> ${note}`);
}

console.log("\n🎉 Exemples classe Map terminés!");
