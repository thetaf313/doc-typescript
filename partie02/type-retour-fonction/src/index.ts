/**
 * Exemple TypeScript pour le projet: type-retour-fonction
 *
 * Démonstration des types de retour de fonctions en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types de retour");

// ============================================
// 1. TYPES DE RETOUR EXPLICITES
// ============================================

function getAge(): number {
  return 25;
}

function getName(): string {
  return "Alice";
}

function isActive(): boolean {
  return true;
}

console.log("\n=== 1. Types de retour explicites ===");
console.log(`Âge: ${getAge()}`);
console.log(`Nom: ${getName()}`);
console.log(`Actif: ${isActive()}`);

// ============================================
// 2. TYPES DE RETOUR UNION
// ============================================

function parseNumber(input: string): number | string {
  const num = parseInt(input);
  if (isNaN(num)) {
    return "Nombre invalide";
  }
  return num;
}

console.log("\n=== 2. Types de retour union ===");
console.log(`Parse "123": ${parseNumber("123")}`);
console.log(`Parse "abc": ${parseNumber("abc")}`);

// ============================================
// 3. TYPES DE RETOUR D'OBJETS
// ============================================

function createPoint(x: number, y: number): { x: number; y: number } {
  return { x, y };
}

function getUserInfo(): { name: string; age: number; email?: string } {
  return {
    name: "Bob",
    age: 30,
    email: "bob@example.com",
  };
}

console.log("\n=== 3. Types de retour d'objets ===");
console.log("Point:", createPoint(10, 20));
console.log("Utilisateur:", getUserInfo());

// ============================================
// 4. INFÉRENCE DE TYPE
// ============================================

function autoInfer() {
  return "TypeScript infère automatiquement"; // string
}

function autoInferNumber() {
  return 42; // number
}

console.log("\n=== 4. Inférence de type ===");
console.log(autoInfer());
console.log(`Nombre inféré: ${autoInferNumber()}`);

console.log("\n🎉 Exemples types de retour terminés!");
