// Fonctions avec nombre variable de paramètres en TypeScript

// ======================
// REST PARAMETERS BASIQUE
// ======================

// Fonction avec paramètres rest
function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("Rest parameters basique:");
console.log("sum():", sum()); // 0
console.log("sum(1):", sum(1)); // 1
console.log("sum(1, 2, 3):", sum(1, 2, 3)); // 6
console.log("sum(1, 2, 3, 4, 5):", sum(1, 2, 3, 4, 5)); // 15

// ======================
// MÉLANGE PARAMÈTRES FIXES ET REST
// ======================

function greetUsers(greeting: string, ...names: string[]): string {
  if (names.length === 0) {
    return `${greeting} tout le monde!`;
  }
  return `${greeting} ${names.join(", ")}!`;
}

console.log("\nParamètres fixes + rest:");
console.log(greetUsers("Bonjour"));
console.log(greetUsers("Salut", "Alice"));
console.log(greetUsers("Hello", "Bob", "Charlie", "Diana"));

// ======================
// FONCTIONS AVEC TYPES VARIÉS
// ======================

function logValues(
  label: string,
  ...values: (string | number | boolean)[]
): void {
  console.log(`${label}:`);
  values.forEach((value, index) => {
    console.log(`  [${index}]: ${value} (${typeof value})`);
  });
}

console.log("\nTypes variés:");
logValues("Mixed data", "hello", 42, true, "world", 3.14, false);

// ======================
// FONCTION AVEC CALLBACK ET REST
// ======================

type ProcessorFunction<T> = (item: T) => T;

function processItems<T>(processor: ProcessorFunction<T>, ...items: T[]): T[] {
  return items.map(processor);
}

const double = (n: number): number => n * 2;
const uppercase = (s: string): string => s.toUpperCase();

console.log("\nCallback + rest:");
console.log("Doubler:", processItems(double, 1, 2, 3, 4));
console.log(
  "Majuscules:",
  processItems(uppercase, "hello", "world", "typescript")
);

// ======================
// SURCHARGES DE FONCTIONS
// ======================

// Surcharges
function combine(a: string, b: string): string;
function combine(a: number, b: number): number;
function combine(...items: string[]): string;
function combine(...items: number[]): number;

// Implémentation
function combine(...args: any[]): any {
  if (args.length === 2) {
    return args[0] + args[1];
  }

  if (typeof args[0] === "string") {
    return args.join(" ");
  }

  if (typeof args[0] === "number") {
    return args.reduce((sum, num) => sum + num, 0);
  }
}

console.log("\nSurcharges de fonctions:");
console.log("combine(2, 3):", combine(2, 3));
console.log("combine('hello', 'world'):", combine("hello", "world"));
console.log("combine(1, 2, 3, 4, 5):", combine(1, 2, 3, 4, 5));
console.log("combine('a', 'b', 'c'):", combine("a", "b", "c"));

// ======================
// FONCTIONS VARIADIQUES TYPÉES
// ======================

interface MathOperation {
  name: string;
  operation: (...args: number[]) => number;
}

const operations: MathOperation[] = [
  {
    name: "add",
    operation: (...nums) => nums.reduce((a, b) => a + b, 0),
  },
  {
    name: "multiply",
    operation: (...nums) => nums.reduce((a, b) => a * b, 1),
  },
  {
    name: "max",
    operation: (...nums) => Math.max(...nums),
  },
  {
    name: "min",
    operation: (...nums) => Math.min(...nums),
  },
];

console.log("\nOpérations mathématiques:");
operations.forEach((op) => {
  const result = op.operation(1, 2, 3, 4, 5);
  console.log(`${op.name}(1, 2, 3, 4, 5) = ${result}`);
});

// ======================
// BUILDERS ET FLUENT API
// ======================

class QueryBuilder {
  private conditions: string[] = [];

  where(...conditions: string[]): QueryBuilder {
    this.conditions.push(...conditions);
    return this;
  }

  build(): string {
    return `SELECT * FROM table WHERE ${this.conditions.join(" AND ")}`;
  }
}

console.log("\nBuilder pattern:");
const query = new QueryBuilder()
  .where("age > 18")
  .where("status = 'active'", "verified = true")
  .build();

console.log("Query:", query);

// ======================
// VALIDATION AVEC REST
// ======================

type Validator<T> = (value: T) => boolean;

function validateAll<T>(value: T, ...validators: Validator<T>[]): boolean {
  return validators.every((validator) => validator(value));
}

const isPositive = (n: number): boolean => n > 0;
const isEven = (n: number): boolean => n % 2 === 0;
const isLessThan100 = (n: number): boolean => n < 100;

console.log("\nValidation:");
console.log(
  "validateAll(10, isPositive, isEven):",
  validateAll(10, isPositive, isEven)
);
console.log(
  "validateAll(15, isPositive, isEven):",
  validateAll(15, isPositive, isEven)
);
console.log(
  "validateAll(50, isPositive, isEven, isLessThan100):",
  validateAll(50, isPositive, isEven, isLessThan100)
);

// ======================
// ÉVÉNEMENTS ET LISTENERS
// ======================

type CustomEventListener<T> = (data: T) => void;

class EventEmitter<T> {
  private listeners: CustomEventListener<T>[] = [];

  addListeners(...listeners: CustomEventListener<T>[]): void {
    this.listeners.push(...listeners);
  }

  emit(data: T): void {
    this.listeners.forEach((listener) => listener(data));
  }
}

const emitter = new EventEmitter<string>();

emitter.addListeners(
  (data: string) => console.log(`Listener 1: ${data}`),
  (data: string) => console.log(`Listener 2: ${data.toUpperCase()}`),
  (data: string) => console.log(`Listener 3: length = ${data.length}`)
);

console.log("\nEvent emitter:");
emitter.emit("Hello TypeScript");

// ======================
// FONCTIONS UTILITAIRES
// ======================

function createFormatter(
  ...formatters: ((s: string) => string)[]
): (s: string) => string {
  return (input: string) => {
    return formatters.reduce((result, formatter) => formatter(result), input);
  };
}

const trim = (s: string): string => s.trim();
const upperCase = (s: string): string => s.toUpperCase();
const addPrefix = (s: string): string => `>>> ${s}`;

const formatter = createFormatter(trim, upperCase, addPrefix);

console.log("\nComposition de fonctions:");
console.log(formatter("  hello world  "));

// ======================
// AGRÉGATION DE DONNÉES
// ======================

interface DataPoint {
  value: number;
  category: string;
}

function aggregateData(
  aggregator: (acc: number, curr: number) => number,
  ...dataPoints: DataPoint[]
): { total: number; categories: string[] } {
  const values = dataPoints.map((dp) => dp.value);
  const categories = [...new Set(dataPoints.map((dp) => dp.category))];

  const total = values.reduce(aggregator, 0);

  return { total, categories };
}

const data: DataPoint[] = [
  { value: 10, category: "A" },
  { value: 20, category: "B" },
  { value: 15, category: "A" },
  { value: 30, category: "C" },
];

console.log("\nAgrégation de données:");
const sumResult = aggregateData((a, b) => a + b, ...data);
console.log("Sum aggregation:", sumResult);

const maxResult = aggregateData((a, b) => Math.max(a, b), ...data);
console.log("Max aggregation:", maxResult);

// ======================
// TEMPLATES ET INTERPOLATION
// ======================

function createTemplate(
  template: string,
  ...substitutions: (string | number)[]
): string {
  return template.replace(/\{\{(\d+)\}\}/g, (match, index) => {
    const idx = parseInt(index);
    return substitutions[idx]?.toString() || match;
  });
}

console.log("\nTemplates:");
const template =
  "Hello {{0}}, you have {{1}} messages and {{2}} notifications.";
console.log(createTemplate(template, "Alice", 5, 12));
console.log(createTemplate(template, "Bob", 0, 3));
