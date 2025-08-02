// Méthode Array.map() en TypeScript

// ======================
// MAP BASIQUE
// ======================

const numbers: number[] = [1, 2, 3, 4, 5];

// Transformation simple
const doubled: number[] = numbers.map((n) => n * 2);
const squared: number[] = numbers.map((n) => n ** 2);

console.log("Map basique:");
console.log("Original:", numbers);
console.log("Doubled:", doubled);
console.log("Squared:", squared);

// ======================
// MAP AVEC TYPES DIFFÉRENTS
// ======================

const names: string[] = ["alice", "bob", "charlie"];

// String vers nombre
const nameLengths: number[] = names.map((name) => name.length);

// String vers objet
interface User {
  name: string;
  id: number;
}

const users: User[] = names.map((name, index) => ({
  name: name.charAt(0).toUpperCase() + name.slice(1),
  id: index + 1,
}));

console.log("\nTransformation de types:");
console.log("Names:", names);
console.log("Lengths:", nameLengths);
console.log("Users:", users);

// ======================
// MAP AVEC INDEX ET ARRAY
// ======================

const items: string[] = ["a", "b", "c", "d"];

const itemsWithIndex: string[] = items.map(
  (item, index, array) => `${item}-${index}/${array.length}`
);

console.log("\nMap avec index:");
console.log("Items with index:", itemsWithIndex);

// ======================
// MAP SUR OBJETS COMPLEXES
// ======================

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

interface ProductDisplay {
  id: number;
  displayName: string;
  formattedPrice: string;
  isExpensive: boolean;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 999, category: "Electronics" },
  { id: 2, name: "Book", price: 15, category: "Education" },
  { id: 3, name: "Phone", price: 599, category: "Electronics" },
  { id: 4, name: "Desk", price: 199, category: "Furniture" },
];

const productDisplays: ProductDisplay[] = products.map((product) => ({
  id: product.id,
  displayName: `${product.name} (${product.category})`,
  formattedPrice: `$${product.price.toFixed(2)}`,
  isExpensive: product.price > 500,
}));

console.log("\nTransformation d'objets:");
productDisplays.forEach((product) => {
  console.log(
    `${product.displayName}: ${product.formattedPrice} ${
      product.isExpensive ? "💰" : "💵"
    }`
  );
});

// ======================
// MAP AVEC FONCTIONS EXTERNE
// ======================

const formatName = (name: string): string =>
  name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.toLowerCase().slice(1))
    .join(" ");

const rawNames: string[] = ["jean DUPONT", "marie martin", "PIERRE durand"];
const formattedNames: string[] = rawNames.map(formatName);

console.log("\nFormatage avec fonction externe:");
console.log("Raw names:", rawNames);
console.log("Formatted names:", formattedNames);

// ======================
// MAP CHAÎNÉ
// ======================

const scores: number[] = [85, 92, 78, 96, 88, 73, 91];

const processedScores: string[] = scores
  .map((score) => score + 5) // Bonus de 5 points
  .map((score) => Math.min(score, 100)) // Plafonner à 100
  .map((score) => (score >= 80 ? "A" : score >= 70 ? "B" : "C")); // Convertir en note

console.log("\nMap chaîné:");
console.log("Original scores:", scores);
console.log("Processed grades:", processedScores);

// ======================
// MAP AVEC TYPES GÉNÉRIQUES
// ======================

function mapWithLogging<T, U>(
  array: T[],
  transform: (item: T, index: number) => U
): U[] {
  console.log(`\nMapping ${array.length} items:`);
  return array.map((item, index) => {
    const result = transform(item, index);
    console.log(`  [${index}]: ${item} -> ${result}`);
    return result;
  });
}

const testNumbers: number[] = [1, 2, 3];
const testResults: string[] = mapWithLogging(
  testNumbers,
  (n, i) => `Item-${i}-${n}`
);

// ======================
// MAP ASYNCHRONE (SIMULATION)
// ======================

interface ApiUser {
  id: number;
  username: string;
}

interface EnrichedUser {
  id: number;
  username: string;
  profile: string;
}

// Simulation d'une fonction async
function enrichUser(user: ApiUser): Promise<EnrichedUser> {
  return Promise.resolve({
    ...user,
    profile: `Profile for ${user.username}`,
  });
}

const apiUsers: ApiUser[] = [
  { id: 1, username: "alice" },
  { id: 2, username: "bob" },
  { id: 3, username: "charlie" },
];

// Map avec Promise.all pour traitement async
async function processUsersAsync(): Promise<void> {
  console.log("\nMap asynchrone:");
  console.log("Processing users...");

  const enrichedUsers: EnrichedUser[] = await Promise.all(
    apiUsers.map((user) => enrichUser(user))
  );

  enrichedUsers.forEach((user) => {
    console.log(`${user.username}: ${user.profile}`);
  });
}

processUsersAsync();

// ======================
// MAP AVEC VALIDATION
// ======================

interface ValidationResult<T> {
  isValid: boolean;
  value?: T;
  error?: string;
}

function validateAndTransform<T, U>(
  items: T[],
  validator: (item: T) => boolean,
  transformer: (item: T) => U,
  errorMessage: string
): ValidationResult<U>[] {
  return items.map((item) => {
    if (validator(item)) {
      return {
        isValid: true,
        value: transformer(item),
      };
    } else {
      return {
        isValid: false,
        error: errorMessage,
      };
    }
  });
}

const emailAddresses: string[] = [
  "user@example.com",
  "invalid-email",
  "admin@site.org",
];
const emailValidation = validateAndTransform(
  emailAddresses,
  (email) => email.includes("@"),
  (email) => email.toLowerCase(),
  "Invalid email format"
);

console.log("\nValidation avec map:");
emailValidation.forEach((result, index) => {
  if (result.isValid) {
    console.log(`✅ ${emailAddresses[index]} -> ${result.value}`);
  } else {
    console.log(`❌ ${emailAddresses[index]} -> ${result.error}`);
  }
});

// ======================
// MAP AVEC GROUPEMENT
// ======================

interface Sale {
  id: number;
  product: string;
  amount: number;
  region: string;
}

const sales: Sale[] = [
  { id: 1, product: "Laptop", amount: 1200, region: "North" },
  { id: 2, product: "Mouse", amount: 25, region: "South" },
  { id: 3, product: "Keyboard", amount: 75, region: "North" },
  { id: 4, product: "Monitor", amount: 300, region: "East" },
];

interface RegionSummary {
  region: string;
  totalAmount: number;
  productCount: number;
  averageAmount: number;
}

// Grouper puis mapper
const regionMap: Map<string, Sale[]> = sales.reduce((map, sale) => {
  const region = sale.region;
  if (!map.has(region)) {
    map.set(region, []);
  }
  map.get(region)!.push(sale);
  return map;
}, new Map<string, Sale[]>());

const regionSummaries: RegionSummary[] = Array.from(regionMap.entries()).map(
  ([region, regionSales]) => ({
    region,
    totalAmount: regionSales.reduce((sum, sale) => sum + sale.amount, 0),
    productCount: regionSales.length,
    averageAmount:
      regionSales.reduce((sum, sale) => sum + sale.amount, 0) /
      regionSales.length,
  })
);

console.log("\nGroupement et mapping:");
regionSummaries.forEach((summary) => {
  console.log(
    `${summary.region}: ${summary.productCount} products, $${
      summary.totalAmount
    } total, $${summary.averageAmount.toFixed(2)} avg`
  );
});

// ======================
// MAP AVEC FILTRAGE CONDITIONNEL
// ======================

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

const tasks: Task[] = [
  { id: 1, title: "Setup project", completed: true, priority: "high" },
  { id: 2, title: "Write tests", completed: false, priority: "medium" },
  { id: 3, title: "Deploy", completed: false, priority: "high" },
  { id: 4, title: "Documentation", completed: false, priority: "low" },
];

// Map conditionnel avec Optional
const urgentTaskTitles: (string | null)[] = tasks.map((task) =>
  task.priority === "high" && !task.completed ? task.title.toUpperCase() : null
);

// Filtrer les nulls
const filteredUrgentTasks: string[] = urgentTaskTitles.filter(
  (title): title is string => title !== null
);

console.log("\nMap conditionnel:");
console.log("All tasks mapped:", urgentTaskTitles);
console.log("Urgent tasks only:", filteredUrgentTasks);
