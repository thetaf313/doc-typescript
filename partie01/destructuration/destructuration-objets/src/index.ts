// Destructuration d'objets en TypeScript

// ======================
// DESTRUCTURATION BASIQUE
// ======================

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  age: 25,
};

// Extraction de propriétés
const {
  id,
  name: userNameBasic,
  email,
}: { id: number; name: string; email: string } = user;
console.log("Destructuration basique:");
console.log("id:", id); // 1
console.log("name:", userNameBasic); // "Alice"
console.log("email:", email); // "alice@example.com"

// ======================
// RENOMMAGE DE VARIABLES
// ======================

const { name: userName, age: userAge }: { name: string; age: number } = user;
console.log("\nRenommage:");
console.log("userName:", userName); // "Alice"
console.log("userAge:", userAge); // 25

// ======================
// VALEURS PAR DÉFAUT
// ======================

interface Product {
  id: number;
  name: string;
  price?: number;
  category?: string;
}

const product: Product = {
  id: 1,
  name: "Laptop",
  // price et category manquants
};

const {
  name: productName,
  price = 0,
  category = "Uncategorized",
}: Product = product;

console.log("\nValeurs par défaut:");
console.log("productName:", productName); // "Laptop"
console.log("price:", price); // 0 (défaut)
console.log("category:", category); // "Uncategorized" (défaut)

// ======================
// DESTRUCTURATION IMBRIQUÉE
// ======================

interface Address {
  street: string;
  city: string;
  country: string;
}

interface UserWithAddress {
  id: number;
  name: string;
  address: Address;
  preferences: {
    theme: string;
    language: string;
  };
}

const userWithAddress: UserWithAddress = {
  id: 2,
  name: "Bob",
  address: {
    street: "123 Main St",
    city: "Paris",
    country: "France",
  },
  preferences: {
    theme: "dark",
    language: "fr",
  },
};

// Destructuration imbriquée
const {
  name: fullName,
  address: { city, country },
  preferences: { theme },
}: UserWithAddress = userWithAddress;

console.log("\nDestructuration imbriquée:");
console.log("fullName:", fullName); // "Bob"
console.log("city:", city); // "Paris"
console.log("country:", country); // "France"
console.log("theme:", theme); // "dark"

// ======================
// REST DANS DESTRUCTURATION
// ======================

interface CompleteUser {
  id: number;
  name: string;
  email: string;
  age: number;
  city: string;
  country: string;
}

const completeUser: CompleteUser = {
  id: 3,
  name: "Charlie",
  email: "charlie@example.com",
  age: 30,
  city: "London",
  country: "UK",
};

const {
  id: userId,
  name: completeName,
  ...otherInfo
}: CompleteUser = completeUser;

console.log("\nRest destructuration:");
console.log("userId:", userId); // 3
console.log("completeName:", completeName); // "Charlie"
console.log("otherInfo:", otherInfo); // { email: "...", age: 30, city: "London", country: "UK" }

// ======================
// DESTRUCTURATION EN PARAMÈTRES
// ======================

interface ApiOptions {
  url: string;
  method?: string;
  timeout?: number;
  headers?: Record<string, string>;
}

function makeRequest({
  url,
  method = "GET",
  timeout = 5000,
  headers = {},
}: ApiOptions): string {
  return `${method} ${url} (timeout: ${timeout}ms, headers: ${
    Object.keys(headers).length
  })`;
}

const requestResult: string = makeRequest({
  url: "https://api.example.com/users",
  method: "POST",
  headers: { "Content-Type": "application/json" },
});

console.log("\nDestructuration en paramètres:");
console.log(requestResult);

// ======================
// DESTRUCTURATION CONDITIONNELLE
// ======================

interface OptionalData {
  required: string;
  optional?: {
    nested?: string;
  };
}

const dataWithOptional: OptionalData = {
  required: "present",
  optional: {
    nested: "value",
  },
};

const dataWithoutOptional: OptionalData = {
  required: "present",
};

// Avec données présentes
const { required, optional: { nested = "default" } = {} }: OptionalData =
  dataWithOptional;
console.log("\nAvec données optionnelles:");
console.log("required:", required); // "present"
console.log("nested:", nested); // "value"

// Avec données manquantes
const {
  required: req2,
  optional: { nested: nested2 = "default" } = {},
}: OptionalData = dataWithoutOptional;
console.log("\nSans données optionnelles:");
console.log("req2:", req2); // "present"
console.log("nested2:", nested2); // "default"

// ======================
// DESTRUCTURATION AVEC TYPES UNION
// ======================

type ResponseSuccess = {
  status: "success";
  data: string;
};

type ResponseError = {
  status: "error";
  message: string;
  code: number;
};

type ApiResponse = ResponseSuccess | ResponseError;

function handleResponse(response: ApiResponse): void {
  const { status } = response;

  if (status === "success") {
    const { data }: ResponseSuccess = response;
    console.log("Success data:", data);
  } else {
    const { message, code }: ResponseError = response;
    console.log("Error:", message, "Code:", code);
  }
}

console.log("\nTypes union:");
handleResponse({ status: "success", data: "User created" });
handleResponse({ status: "error", message: "Not found", code: 404 });

// ======================
// DESTRUCTURATION DYNAMIQUE
// ======================

interface DynamicObject {
  [key: string]: string | number;
}

const dynamicObj: DynamicObject = {
  name: "Dynamic",
  count: 42,
  type: "example",
};

// Destructuration avec clés calculées
const keyToExtract: string = "name";
const { [keyToExtract]: extractedValue }: DynamicObject = dynamicObj;

console.log("\nDestructuration dynamique:");
console.log("extractedValue:", extractedValue); // "Dynamic"

// ======================
// DESTRUCTURATION DE RETOUR DE FONCTION
// ======================

interface Coordinates {
  x: number;
  y: number;
  z?: number;
}

function getCoordinates(): Coordinates {
  return { x: 10, y: 20, z: 30 };
}

const { x, y, z = 0 }: Coordinates = getCoordinates();

console.log("\nRetour de fonction:");
console.log("x:", x); // 10
console.log("y:", y); // 20
console.log("z:", z); // 30
