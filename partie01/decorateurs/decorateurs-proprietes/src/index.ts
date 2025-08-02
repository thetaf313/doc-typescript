/**
 * Exemple TypeScript pour le projet: decorateurs-proprietes
 *
 * Démonstration des décorateurs de propriétés en TypeScript
 * Les décorateurs de propriétés permettent de modifier le comportement des propriétés de classe
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Décorateurs de Propriétés");

// ============================================
// 1. DECORATOR DE PROPRIÉTÉ SIMPLE
// ============================================

function logProperty(target: any, propertyKey: string) {
  console.log(
    `🔍 Propriété "${propertyKey}" définie dans ${target.constructor.name}`
  );
}

class SimpleClass {
  @logProperty
  name: string = "Test";

  @logProperty
  age: number = 25;
}

console.log("\n=== 1. Décorateur simple ===");
const simple = new SimpleClass();
console.log(`Instance créée: ${simple.name}, ${simple.age}`);

// ============================================
// 2. DECORATOR AVEC VALIDATION
// ============================================

function required(target: any, propertyKey: string) {
  const privateKey = `_${propertyKey}`;

  Object.defineProperty(target, propertyKey, {
    get() {
      return this[privateKey];
    },
    set(value: any) {
      if (value === undefined || value === null || value === "") {
        throw new Error(`❌ La propriété "${propertyKey}" est requise`);
      }
      this[privateKey] = value;
    },
    enumerable: true,
    configurable: true,
  });
}

class ValidationClass {
  @required
  email: string = "";

  @required
  password: string = "";

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }
}

console.log("\n=== 2. Validation des propriétés ===");
try {
  const user1 = new ValidationClass("user@test.com", "secret123");
  console.log(`✅ Utilisateur valide: ${user1.email}`);

  // Ceci va lever une erreur
  user1.email = "";
} catch (error) {
  console.log((error as Error).message);
}

// ============================================
// 3. DECORATOR AVEC FORMATAGE
// ============================================

function capitalize(target: any, propertyKey: string) {
  const privateKey = `_${propertyKey}`;

  Object.defineProperty(target, propertyKey, {
    get() {
      return this[privateKey];
    },
    set(value: string) {
      if (typeof value === "string") {
        this[privateKey] =
          value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      } else {
        this[privateKey] = value;
      }
    },
    enumerable: true,
    configurable: true,
  });
}

function uppercase(target: any, propertyKey: string) {
  const privateKey = `_${propertyKey}`;

  Object.defineProperty(target, propertyKey, {
    get() {
      return this[privateKey];
    },
    set(value: string) {
      this[privateKey] =
        typeof value === "string" ? value.toUpperCase() : value;
    },
    enumerable: true,
    configurable: true,
  });
}

class FormatClass {
  @capitalize
  firstName: string = "";

  @capitalize
  lastName: string = "";

  @uppercase
  code: string = "";

  constructor(firstName: string, lastName: string, code: string) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.code = code;
  }
}

console.log("\n=== 3. Formatage automatique ===");
const person = new FormatClass("jean", "DUPONT", "abc123");
console.log(`Nom formaté: ${person.firstName} ${person.lastName}`);
console.log(`Code formaté: ${person.code}`);

// ============================================
// 4. DECORATOR AVEC MÉTADONNÉES
// ============================================

const metadataStore = new Map<string, any>();

function column(tableName: string, columnName?: string) {
  return function (target: any, propertyKey: string) {
    const key = `${target.constructor.name}.${propertyKey}`;
    metadataStore.set(key, {
      table: tableName,
      column: columnName || propertyKey,
      property: propertyKey,
    });
    console.log(
      `📊 Mapping: ${propertyKey} -> ${tableName}.${columnName || propertyKey}`
    );
  };
}

class UserEntity {
  @column("users", "user_id")
  id: number = 0;

  @column("users", "full_name")
  name: string = "";

  @column("users")
  email: string = "";

  @column("users", "created_date")
  createdAt: Date = new Date();
}

console.log("\n=== 4. Métadonnées de mapping ===");
const userEntity = new UserEntity();
userEntity.id = 1;
userEntity.name = "Alice";
userEntity.email = "alice@test.com";

// Afficher les métadonnées
console.log("Métadonnées enregistrées:");
for (const [key, metadata] of metadataStore.entries()) {
  if (key.startsWith("UserEntity.")) {
    console.log(`  ${key}: ${JSON.stringify(metadata)}`);
  }
}

// ============================================
// 5. DECORATOR AVEC OBSERVATEUR
// ============================================

const observers = new Map<string, Function[]>();

function observable(target: any, propertyKey: string) {
  const privateKey = `_${propertyKey}`;
  const observerKey = `${target.constructor.name}.${propertyKey}`;

  if (!observers.has(observerKey)) {
    observers.set(observerKey, []);
  }

  Object.defineProperty(target, propertyKey, {
    get() {
      return this[privateKey];
    },
    set(value: any) {
      const oldValue = this[privateKey];
      this[privateKey] = value;

      // Notifier les observateurs
      const propertyObservers = observers.get(observerKey) || [];
      propertyObservers.forEach((callback) => {
        callback(value, oldValue, propertyKey);
      });
    },
    enumerable: true,
    configurable: true,
  });
}

class ObservableClass {
  @observable
  status: string = "inactive";

  @observable
  value: number = 0;

  // Méthode pour ajouter un observateur
  static addObserver(
    className: string,
    propertyName: string,
    callback: Function
  ) {
    const key = `${className}.${propertyName}`;
    if (!observers.has(key)) {
      observers.set(key, []);
    }
    observers.get(key)?.push(callback);
  }
}

console.log("\n=== 5. Propriétés observables ===");

// Ajouter des observateurs
ObservableClass.addObserver(
  "ObservableClass",
  "status",
  (newVal: string, oldVal: string) => {
    console.log(`📢 Status changé: ${oldVal} -> ${newVal}`);
  }
);

ObservableClass.addObserver(
  "ObservableClass",
  "value",
  (newVal: number, oldVal: number) => {
    console.log(`📢 Value changée: ${oldVal} -> ${newVal}`);
  }
);

const observable1 = new ObservableClass();
observable1.status = "active";
observable1.value = 42;
observable1.status = "pending";

// ============================================
// 6. DECORATOR AVEC CACHE
// ============================================

const propertyCache = new Map<string, any>();

function cached(
  target: any,
  propertyKey: string,
  descriptor?: PropertyDescriptor
) {
  if (descriptor && typeof descriptor.get === "function") {
    const originalGetter = descriptor.get;

    descriptor.get = function () {
      const cacheKey = `${
        this.constructor.name
      }.${propertyKey}.${JSON.stringify(arguments)}`;

      if (propertyCache.has(cacheKey)) {
        console.log(`💾 Cache hit pour ${propertyKey}`);
        return propertyCache.get(cacheKey);
      }

      console.log(`🔄 Cache miss pour ${propertyKey}, calcul...`);
      const result = originalGetter.call(this);
      propertyCache.set(cacheKey, result);
      return result;
    };
  }
}

class CachedClass {
  private _data: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  @cached
  get expensiveCalculation(): number {
    // Simulation d'un calcul coûteux
    return this._data.reduce((sum, num) => sum + num * num, 0);
  }

  @cached
  get dataLength(): number {
    return this._data.length;
  }
}

console.log("\n=== 6. Cache de propriétés ===");
const cachedInstance = new CachedClass();
console.log(`Résultat 1: ${cachedInstance.expensiveCalculation}`);
console.log(`Résultat 2: ${cachedInstance.expensiveCalculation}`);
console.log(`Longueur 1: ${cachedInstance.dataLength}`);
console.log(`Longueur 2: ${cachedInstance.dataLength}`);

// ============================================
// 7. DÉCORATEUR FACTORY AVEC PARAMÈTRES
// ============================================

function range(min: number, max: number) {
  return function (target: any, propertyKey: string) {
    const privateKey = `_${propertyKey}`;

    Object.defineProperty(target, propertyKey, {
      get() {
        return this[privateKey];
      },
      set(value: number) {
        if (typeof value !== "number") {
          throw new Error(`❌ ${propertyKey} doit être un nombre`);
        }
        if (value < min || value > max) {
          throw new Error(`❌ ${propertyKey} doit être entre ${min} et ${max}`);
        }
        this[privateKey] = value;
      },
      enumerable: true,
      configurable: true,
    });
  };
}

function minLength(length: number) {
  return function (target: any, propertyKey: string) {
    const privateKey = `_${propertyKey}`;

    Object.defineProperty(target, propertyKey, {
      get() {
        return this[privateKey];
      },
      set(value: string) {
        if (typeof value !== "string") {
          throw new Error(`❌ ${propertyKey} doit être une chaîne`);
        }
        if (value.length < length) {
          throw new Error(
            `❌ ${propertyKey} doit avoir au moins ${length} caractères`
          );
        }
        this[privateKey] = value;
      },
      enumerable: true,
      configurable: true,
    });
  };
}

class ValidatedProduct {
  @minLength(3)
  name: string = "";

  @range(0, 1000)
  price: number = 0;

  @range(0, 100)
  rating: number = 0;

  constructor(name: string, price: number, rating: number) {
    this.name = name;
    this.price = price;
    this.rating = rating;
  }
}

console.log("\n=== 7. Décorateurs avec paramètres ===");
try {
  const product1 = new ValidatedProduct("Laptop", 899.99, 85);
  console.log(
    `✅ Produit valide: ${product1.name} - ${product1.price}€ (${product1.rating}/100)`
  );

  // Test des validations
  product1.price = 1200; // Erreur: > 1000
} catch (error) {
  console.log((error as Error).message);
}

try {
  const product2 = new ValidatedProduct("PC", 500, 90); // Erreur: nom trop court
} catch (error) {
  console.log((error as Error).message);
}

console.log("\n🎉 Tous les exemples de décorateurs de propriétés terminés!");
