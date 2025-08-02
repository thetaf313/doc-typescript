/**
 * Exemple TypeScript pour le projet: type-never
 *
 * Démonstration du type never en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Type Never");

// ============================================
// 1. FONCTION QUI NE RETOURNE JAMAIS
// ============================================

function throwError(message: string): never {
  throw new Error(message);
}

console.log("\n=== 1. Fonctions never ===");
console.log("throwError lance une exception");

// ============================================
// 2. EXHAUSTIVE CHECKING
// ============================================

type Animal = "cat" | "dog" | "bird";

function makeSound(animal: Animal): string {
  switch (animal) {
    case "cat":
      return "Miaou";
    case "dog":
      return "Woof";
    case "bird":
      return "Tweet";
    default:
      // Si on ajoute un nouveau type à Animal, TypeScript nous alertera ici
      const exhaustive: never = animal;
      throw new Error(`Animal non géré: ${exhaustive}`);
  }
}

console.log("\n=== 2. Exhaustive checking ===");
console.log(`Chat: ${makeSound("cat")}`);
console.log(`Chien: ${makeSound("dog")}`);
console.log(`Oiseau: ${makeSound("bird")}`);

// ============================================
// 3. VALIDATION AVEC NEVER
// ============================================

function validateAge(age: number): number | never {
  if (age < 0 || age > 150) {
    throw new Error(`Âge invalide: ${age}`);
  }
  return age;
}

console.log("\n=== 3. Validation avec never ===");
try {
  console.log(`Âge valide: ${validateAge(25)}`);
  console.log(`Âge valide: ${validateAge(45)}`);
  validateAge(-5);
} catch (error) {
  console.log(`Erreur capturée: ${(error as Error).message}`);
}

console.log("\n🎉 Exemples type never terminés!");
