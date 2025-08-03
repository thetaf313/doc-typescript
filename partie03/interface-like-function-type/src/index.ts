/**
 * Exemple TypeScript pour le projet: interface-like-function-type
 *
 * Démonstration des interfaces de type fonction en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Interface de type fonction");

// ============================================
// 1. INTERFACE FONCTION BASIQUE
// ============================================

// Interface définissant une signature de fonction
interface MathOperation {
  (a: number, b: number): number;
}

interface StringFormatter {
  (input: string): string;
}

// Implémentations
const add: MathOperation = (a, b) => a + b;
const multiply: MathOperation = (a, b) => a * b;
const subtract: MathOperation = (a, b) => a - b;

const uppercase: StringFormatter = (input) => input.toUpperCase();
const lowercase: StringFormatter = (input) => input.toLowerCase();

console.log("\n=== 1. Interface fonction basique ===");
console.log("Add 5 + 3 =", add(5, 3));
console.log("Multiply 4 × 6 =", multiply(4, 6));
console.log("Uppercase:", uppercase("hello world"));

// Fonction utilisant l'interface
function calculate(operation: MathOperation, x: number, y: number): number {
  return operation(x, y);
}

console.log("Calculate with add:", calculate(add, 10, 5));
console.log("Calculate with multiply:", calculate(multiply, 10, 5));

// ============================================
// 2. INTERFACE AVEC PROPRIÉTÉS ET MÉTHODES
// ============================================

// Interface combinant fonction et propriétés
interface Counter {
  (increment?: number): number; // Signature de fonction
  count: number; // Propriété
  reset(): void; // Méthode
  getValue(): number; // Méthode
}

// Factory pour créer un counter
function createCounter(): Counter {
  let currentCount = 0;

  // Fonction principale
  const counter = function (increment: number = 1): number {
    currentCount += increment;
    return currentCount;
  } as Counter;

  // Ajout des propriétés et méthodes
  Object.defineProperty(counter, "count", {
    get: () => currentCount,
    enumerable: true,
  });

  counter.reset = function () {
    currentCount = 0;
    console.log("Counter reset to 0");
  };

  counter.getValue = function () {
    return currentCount;
  };

  return counter;
}

console.log("\n=== 2. Interface avec propriétés et méthodes ===");
const counter = createCounter();

console.log("Initial count:", counter.count);
console.log("After increment:", counter());
console.log("After increment by 5:", counter(5));
console.log("Current value:", counter.getValue());

counter.reset();
console.log("After reset:", counter.count);

// ============================================
// 3. INTERFACE FONCTION GÉNÉRIQUE
// ============================================

interface Validator<T> {
  (value: T): boolean;
  errorMessage: string;
}

interface Transform<T, U> {
  (input: T): U;
  description: string;
}

// Validators
const emailValidator: Validator<string> = function (email: string): boolean {
  return email.includes("@") && email.includes(".");
};
emailValidator.errorMessage = "Email must contain @ and .";

const positiveNumberValidator: Validator<number> = function (
  num: number
): boolean {
  return num > 0;
};
positiveNumberValidator.errorMessage = "Number must be positive";

// Transformers
const stringToNumber: Transform<string, number> = function (
  str: string
): number {
  return parseInt(str, 10);
};
stringToNumber.description = "Converts string to number";

const numberToString: Transform<number, string> = function (
  num: number
): string {
  return num.toString();
};
numberToString.description = "Converts number to string";

console.log("\n=== 3. Interface fonction générique ===");

// Test des validators
console.log("Email validation:", emailValidator("test@example.com"));
console.log("Invalid email:", emailValidator("invalid"));
console.log("Email error:", emailValidator.errorMessage);

console.log("Number validation:", positiveNumberValidator(5));
console.log("Negative number:", positiveNumberValidator(-3));

// Test des transformers
console.log("String to number:", stringToNumber("123"));
console.log("Transform description:", stringToNumber.description);

// Fonction générique utilisant les interfaces
function validateAndTransform<T, U>(
  value: T,
  validator: Validator<T>,
  transformer: Transform<T, U>
): { success: boolean; result?: U; error?: string } {
  if (!validator(value)) {
    return {
      success: false,
      error: validator.errorMessage,
    };
  }

  return {
    success: true,
    result: transformer(value),
  };
}

const result1 = validateAndTransform(
  "42",
  positiveNumberValidator as any,
  stringToNumber
);

const lengthTransform: Transform<string, number> = Object.assign(
  (s: string) => s.length,
  { description: "Calcule la longueur de la chaîne" }
);

const result2 = validateAndTransform(
  "invalid@",
  emailValidator,
  lengthTransform
);

console.log("Validation result 1:", result1);
console.log("Validation result 2:", result2);

console.log("\n🎉 Exemples interface de type fonction terminés!");
