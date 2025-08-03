/**
 * Exemple TypeScript pour le projet: arrow-function
 *
 * Démonstration des fonctions fléchées (arrow functions) en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Arrow Functions");

// ============================================
// 1. SYNTAXE BASIQUE DES ARROW FUNCTIONS
// ============================================

// Fonction traditionnelle
function addClassic(a: number, b: number): number {
  return a + b;
}

// Arrow function équivalente
const addArrow = (a: number, b: number): number => {
  return a + b;
};

// Arrow function simplifiée (une seule expression)
const addSimple = (a: number, b: number): number => a + b;

console.log("\n=== 1. Syntaxe basique ===");
console.log("Fonction classique:", addClassic(5, 3));
console.log("Arrow function:", addArrow(5, 3));
console.log("Arrow function simplifiée:", addSimple(5, 3));

// ============================================
// 2. ARROW FUNCTIONS ET LE CONTEXTE THIS
// ============================================

class Calculator {
  private value: number = 0;

  // Méthode traditionnelle - 'this' change selon le contexte
  traditionalMethod(): void {
    setTimeout(function () {
      // 'this' ne fait plus référence à Calculator ici
      // console.log(this.value); // Erreur !
    }, 100);
  }

  // Arrow function - 'this' conserve le contexte
  arrowMethod(): void {
    setTimeout(() => {
      console.log("Valeur depuis arrow function:", this.value);
    }, 100);
  }

  setValue(val: number): void {
    this.value = val;
  }
}

console.log("\n=== 2. Contexte this ===");
const calc = new Calculator();
calc.setValue(42);
calc.arrowMethod(); // Fonctionne correctement

// ============================================
// 3. ARROW FUNCTIONS AVEC DIFFÉRENTS PARAMÈTRES
// ============================================

// Sans paramètre
const sayHello = (): string => "Hello!";

// Un seul paramètre (parenthèses optionnelles)
const double = (x: number): number => x * 2;
const doubleAlt = (x: number) => x * 2; // Type inféré pour le retour

// Plusieurs paramètres
const multiply = (a: number, b: number): number => a * b;

// Paramètre avec destructuration
const greetUser = ({ name, age }: { name: string; age: number }): string =>
  `Hello ${name}, you are ${age} years old`;

console.log("\n=== 3. Différents paramètres ===");
console.log("Sans paramètre:", sayHello());
console.log("Un paramètre:", double(5));
console.log("Plusieurs paramètres:", multiply(4, 7));
console.log("Destructuration:", greetUser({ name: "Alice", age: 25 }));

console.log("\n🎉 Exemples arrow functions terminés!");
