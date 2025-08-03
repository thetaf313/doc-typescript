/**
 * Exemple TypeScript pour le projet: decorator-factory
 *
 * Démonstration des decorator factories en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Decorator Factories");

// ============================================
// 1. DECORATOR FACTORY BASIQUE
// ============================================

// Factory qui retourne un décorateur
function LogClass(message: string) {
  return function (target: any) {
    console.log(`\n=== 1. Decorator factory basique ===`);
    console.log(`${message}: ${target.name}`);
  };
}

function WithMetadata(key: string, value: any) {
  return function (target: any) {
    if (!target.metadata) {
      target.metadata = {};
    }
    target.metadata[key] = value;
    console.log(`Metadata added: ${key} = ${value}`);
  };
}

@LogClass("Classe utilisateur créée")
@WithMetadata("version", "1.0")
@WithMetadata("author", "Alice")
class User {
  constructor(public name: string) {}
}

const user = new User("Bob");
console.log("User metadata:", (User as any).metadata);

// ============================================
// 2. DECORATOR FACTORY POUR MÉTHODES
// ============================================

function LogExecution(logLevel: "debug" | "info" | "warn") {
  return function (
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const start = Date.now();
      console.log(
        `\n[${logLevel.toUpperCase()}] Executing ${propertyName} with args:`,
        args
      );

      const result = originalMethod.apply(this, args);

      const duration = Date.now() - start;
      console.log(
        `[${logLevel.toUpperCase()}] ${propertyName} completed in ${duration}ms`
      );

      return result;
    };
  };
}

function Retry(maxAttempts: number) {
  return function (
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      let attempts = 0;

      while (attempts < maxAttempts) {
        try {
          attempts++;
          console.log(`Attempt ${attempts}/${maxAttempts} for ${propertyName}`);
          return originalMethod.apply(this, args);
        } catch (error) {
          if (attempts === maxAttempts) {
            console.log(
              `All ${maxAttempts} attempts failed for ${propertyName}`
            );
            throw error;
          }
          console.log(`Attempt ${attempts} failed, retrying...`);
        }
      }
    };
  };
}

class ApiService {
  @LogExecution("info")
  getData(id: number): string {
    return `Data for ID: ${id}`;
  }

  @LogExecution("debug")
  @Retry(3)
  unstableOperation(shouldFail: boolean): string {
    if (shouldFail && Math.random() > 0.3) {
      throw new Error("Random failure");
    }
    return "Operation successful";
  }
}

console.log("\n=== 2. Decorator factory pour méthodes ===");
const apiService = new ApiService();

const data = apiService.getData(123);
console.log("Retrieved:", data);

try {
  const result = apiService.unstableOperation(true);
  console.log("Unstable operation result:", result);
} catch (error) {
  console.log("Operation finally failed:", (error as Error).message);
}

// ============================================
// 3. DECORATOR FACTORY POUR PROPRIÉTÉS
// ============================================

function ValidateRange(min: number, max: number) {
  return function (target: any, propertyName: string) {
    let value: number;

    const getter = () => value;
    const setter = (newValue: number) => {
      console.log(
        `Validating ${propertyName}: ${newValue} (range: ${min}-${max})`
      );
      if (newValue < min || newValue > max) {
        throw new Error(`${propertyName} must be between ${min} and ${max}`);
      }
      value = newValue;
      console.log(`${propertyName} set to: ${newValue}`);
    };

    Object.defineProperty(target, propertyName, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true,
    });
  };
}

function Required(target: any, propertyName: string) {
  let value: any;

  const getter = () => {
    if (value === undefined) {
      throw new Error(`Property ${propertyName} is required but not set`);
    }
    return value;
  };

  const setter = (newValue: any) => {
    if (newValue === undefined || newValue === null) {
      throw new Error(`Property ${propertyName} cannot be null or undefined`);
    }
    value = newValue;
    console.log(`Required property ${propertyName} set to:`, newValue);
  };

  Object.defineProperty(target, propertyName, {
    get: getter,
    set: setter,
    enumerable: true,
    configurable: true,
  });
}

class Product {
  @Required
  name!: string;

  @ValidateRange(0, 10000)
  price!: number;

  @ValidateRange(0, 5)
  rating!: number;

  constructor() {
    // Les propriétés avec décorateurs doivent être initialisées
  }
}

console.log("\n=== 3. Decorator factory pour propriétés ===");
const product = new Product();

try {
  product.name = "Laptop";
  product.price = 999;
  product.rating = 4.5;

  console.log("Product configured successfully:");
  console.log(`Name: ${product.name}`);
  console.log(`Price: ${product.price}`);
  console.log(`Rating: ${product.rating}`);

  // Test validation
  // product.price = 15000; // Erreur: hors limite
  // product.rating = 6;    // Erreur: hors limite
} catch (error) {
  console.log("Validation error:", (error as Error).message);
}

console.log("\n🎉 Exemples decorator factories terminés!");
