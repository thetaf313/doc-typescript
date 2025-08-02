// Décorateurs de classes en TypeScript

// ======================
// DÉCORATEUR SIMPLE
// ======================

function logged(constructor: Function) {
  console.log(`Classe créée: ${constructor.name}`);
}

@logged
class SimpleClass {
  constructor(public name: string) {}
}

console.log("Création d'instances:");
const instance1 = new SimpleClass("Instance 1");
const instance2 = new SimpleClass("Instance 2");

// ======================
// DÉCORATEUR AVEC PARAMÈTRES (FACTORY)
// ======================

function component(selector: string) {
  return function (constructor: Function) {
    console.log(`Composant "${selector}" enregistré pour ${constructor.name}`);
  };
}

@component("app-header")
class HeaderComponent {
  title: string = "Header";
}

@component("app-footer")
class FooterComponent {
  text: string = "Footer";
}

// ======================
// DÉCORATEUR QUI MODIFIE LA CLASSE
// ======================

function serializable<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    serialize(): string {
      return JSON.stringify(this);
    }

    static deserialize(json: string): any {
      return Object.assign(new constructor(), JSON.parse(json));
    }
  };
}

@serializable
class User {
  constructor(public name: string, public age: number) {}
}

const user = new User("Alice", 25);
console.log("\nSérialisation:");
console.log("User:", user);
console.log("Serialized:", (user as any).serialize());

// ======================
// DÉCORATEUR DE TIMESTAMP
// ======================

function timestamped<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    createdAt: Date = new Date();

    getAge(): number {
      return Date.now() - this.createdAt.getTime();
    }
  };
}

@timestamped
class MyDocument {
  constructor(public title: string, public content: string) {}
}

const doc = new MyDocument("Mon Document", "Contenu du document");
setTimeout(() => {
  console.log("\nTimestamp:");
  console.log("Document:", doc);
  console.log("Age (ms):", (doc as any).getAge());
}, 100);

// ======================
// DÉCORATEUR DE VALIDATION
// ======================

interface ValidatedClass {
  validate(): boolean;
}

function validated<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor implements ValidatedClass {
    validate(): boolean {
      for (const key in this) {
        const value = this[key];
        if (value === null || value === undefined || value === "") {
          console.log(`Validation failed: ${key} is empty`);
          return false;
        }
      }
      return true;
    }
  };
}

@validated
class Product {
  constructor(
    public name: string,
    public price: number,
    public category: string
  ) {}
}

const validProduct = new Product("Laptop", 999, "Electronics");
const invalidProduct = new Product("", 999, "Electronics");

console.log("\nValidation:");
console.log("Valid product:", (validProduct as any).validate());
console.log("Invalid product:", (invalidProduct as any).validate());

// ======================
// MULTIPLE DÉCORATEURS
// ======================

function database(table: string) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    (constructor as any).tableName = table;
    console.log(`Entité ${constructor.name} mappée sur table "${table}"`);
    return constructor;
  };
}

function auditable<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    updatedAt?: Date;

    touch(): void {
      this.updatedAt = new Date();
    }
  };
}

@database("customers")
@auditable
@timestamped
class Customer {
  constructor(public name: string, public email: string) {}
}

const customer = new Customer("Bob", "bob@example.com");
console.log("\nMultiple décorateurs:");
console.log("Customer:", customer);
console.log("Table name:", (Customer as any).tableName);
(customer as any).touch();
console.log("After touch:", customer);

// ======================
// DÉCORATEUR DE CACHE
// ======================

function cached(ttl: number = 5000) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    const cache = new Map<string, { value: any; expires: number }>();

    return class extends constructor {
      static getInstance(...args: any[]): any {
        const key = JSON.stringify(args);
        const now = Date.now();

        const cached = cache.get(key);
        if (cached && cached.expires > now) {
          console.log(`Cache hit for ${constructor.name}`);
          return cached.value;
        }

        const instance = new constructor(...args);
        cache.set(key, { value: instance, expires: now + ttl });
        console.log(`Cache miss for ${constructor.name}`);
        return instance;
      }
    };
  };
}

@cached(2000)
class ExpensiveService {
  constructor(public config: string) {
    console.log(`Creating expensive service with config: ${config}`);
  }
}

console.log("\nCache decorator:");
const service1 = (ExpensiveService as any).getInstance("config1");
const service2 = (ExpensiveService as any).getInstance("config1"); // Cache hit
const service3 = (ExpensiveService as any).getInstance("config2"); // Different config

// ======================
// DÉCORATEUR AVEC MÉTADONNÉES
// ======================

const metadataKey = Symbol("metadata");

function entity(metadata: { version: string; author: string }) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    Reflect.defineProperty(constructor, metadataKey, {
      value: metadata,
      writable: false,
    });
    return constructor;
  };
}

function getEntityMetadata(constructor: Function): any {
  return Reflect.get(constructor, metadataKey);
}

@entity({ version: "1.0", author: "TypeScript Team" })
class Article {
  constructor(public title: string, public content: string) {}
}

console.log("\nMétadonnées:");
console.log("Article metadata:", getEntityMetadata(Article));

// ======================
// DÉCORATEUR DE PERFORMANCE
// ======================

function performanceTracker<T extends { new (...args: any[]): {} }>(
  constructor: T
) {
  return class extends constructor {
    constructor(...args: any[]) {
      const start = Date.now();
      super(...args);
      const end = Date.now();
      console.log(`${constructor.name} construction time: ${end - start}ms`);
    }
  };
}

@performanceTracker
class HeavyClass {
  private data: number[] = [];

  constructor(size: number) {
    // Simulation de traitement lourd
    for (let i = 0; i < size; i++) {
      this.data.push(Math.random() * 1000);
    }
  }
}

console.log("\nPerformance:");
const heavy1 = new HeavyClass(10000);
const heavy2 = new HeavyClass(50000);

// ======================
// DÉCORATEUR SINGLETON
// ======================

function singleton<T extends { new (...args: any[]): {} }>(constructor: T) {
  let instance: any;

  return class extends constructor {
    constructor(...args: any[]) {
      if (instance) {
        return instance;
      }
      super(...args);
      instance = this;
    }
  } as any;
}

@singleton
class ConfigService {
  constructor(public appName: string) {
    console.log(`ConfigService created for ${appName}`);
  }
}

console.log("\nSingleton:");
const config1 = new ConfigService("App1");
const config2 = new ConfigService("App2"); // Même instance
console.log("Same instance:", config1 === config2);
