// Destructuration de tableaux en TypeScript

// ======================
// DESTRUCTURATION BASIQUE
// ======================

const numbers: number[] = [1, 2, 3, 4, 5];

// Extraction par position
const [first, second, third] = numbers;
console.log("Destructuration basique:");
console.log("first:", first); // 1
console.log("second:", second); // 2
console.log("third:", third); // 3

// ======================
// IGNORER DES ÉLÉMENTS
// ======================

const colors: string[] = ["red", "green", "blue", "yellow", "purple"];

// Ignorer des éléments avec des virgules
const [primaryColor, , tertiaryColor] = colors;
console.log("\nIgnorer des éléments:");
console.log("primaryColor:", primaryColor); // "red"
console.log("tertiaryColor:", tertiaryColor); // "blue"

// ======================
// VALEURS PAR DÉFAUT
// ======================

const incompleteData: (string | undefined)[] = ["Alice"];

const [userName = "Unknown", userAge = "0"] = incompleteData;
console.log("\nValeurs par défaut:");
console.log("userName:", userName); // "Alice"
console.log("userAge:", userAge); // "0" (défaut)

// ======================
// REST DANS DESTRUCTURATION
// ======================

const scores: number[] = [95, 87, 92, 78, 85, 90];

const [bestScore, secondBest, ...otherScores] = scores;
console.log("\nRest destructuration:");
console.log("bestScore:", bestScore); // 95
console.log("secondBest:", secondBest); // 87
console.log("otherScores:", otherScores); // [92, 78, 85, 90]

// ======================
// ÉCHANGE DE VARIABLES
// ======================

let a: number = 10;
let b: number = 20;

console.log("\nAvant échange:");
console.log("a:", a); // 10
console.log("b:", b); // 20

// Échange sans variable temporaire
[a, b] = [b, a];

console.log("Après échange:");
console.log("a:", a); // 20
console.log("b:", b); // 10

// ======================
// DESTRUCTURATION IMBRIQUÉE
// ======================

const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const [
  [firstRow1, firstRow2],
  [secondRow1],
  [thirdRow1, , thirdRow3],
]: number[][] = matrix;
console.log("\nDestructuration imbriquée:");
console.log("firstRow1:", firstRow1); // 1
console.log("firstRow2:", firstRow2); // 2
console.log("secondRow1:", secondRow1); // 4
console.log("thirdRow1:", thirdRow1); // 7
console.log("thirdRow3:", thirdRow3); // 9

// ======================
// DESTRUCTURATION EN PARAMÈTRES
// ======================

function processCoordinates([x, y, z = 0]: [number, number, number?]): string {
  return `Point: (${x}, ${y}, ${z})`;
}

const point2D: [number, number] = [10, 20];
const point3D: [number, number, number] = [15, 25, 35];

console.log("\nDestructuration en paramètres:");
console.log(processCoordinates(point2D)); // "Point: (10, 20, 0)"
console.log(processCoordinates(point3D)); // "Point: (15, 25, 35)"

// ======================
// ITÉRATION AVEC DESTRUCTURATION
// ======================

const users: [string, number][] = [
  ["Alice", 25],
  ["Bob", 30],
  ["Charlie", 35],
];

console.log("\nItération avec destructuration:");
for (const [userName, age] of users) {
  console.log(`${userName} is ${age} years old`);
}

// ======================
// DESTRUCTURATION DE RETOUR DE FONCTION
// ======================

function getMinMax(numbers: number[]): [number, number] {
  const min: number = Math.min(...numbers);
  const max: number = Math.max(...numbers);
  return [min, max];
}

const testNumbers: number[] = [45, 12, 78, 23, 67];
const [minimum, maximum]: [number, number] = getMinMax(testNumbers);

console.log("\nRetour de fonction:");
console.log("minimum:", minimum); // 12
console.log("maximum:", maximum); // 78

// ======================
// TUPLES TYPÉS
// ======================

type UserInfo = [string, number, boolean]; // [name, age, isActive]
type Coordinates = [number, number, number]; // [x, y, z]

const userInfo: UserInfo = ["Diana", 28, true];
const [userNameTuple, userAgeTuple, isActive]: UserInfo = userInfo;

console.log("\nTuples typés:");
console.log("userNameTuple:", userNameTuple); // "Diana"
console.log("userAgeTuple:", userAgeTuple); // 28
console.log("isActive:", isActive); // true

// ======================
// DESTRUCTURATION AVEC MAP
// ======================

const entries: [string, number][] = [
  ["apples", 5],
  ["bananas", 3],
  ["oranges", 8],
];

const inventory: Map<string, number> = new Map(entries);

console.log("\nDestructuration avec Map:");
for (const [fruit, quantity] of inventory) {
  console.log(`${fruit}: ${quantity}`);
}

// ======================
// DESTRUCTURATION CONDITIONNELLE
// ======================

function processArray(arr: number[]): void {
  if (arr.length >= 2) {
    const [firstEl, secondEl] = arr;
    console.log("First two elements:", firstEl, secondEl);
  } else if (arr.length === 1) {
    const [onlyEl] = arr;
    console.log("Only element:", onlyEl);
  } else {
    console.log("Empty array");
  }
}

console.log("\nDestructuration conditionnelle:");
processArray([100, 200, 300]); // "First two elements: 100 200"
processArray([42]); // "Only element: 42"
processArray([]); // "Empty array"

// ======================
// DESTRUCTURATION AVEC SPREAD
// ======================

const fullData: (string | number)[] = ["header", 1, 2, 3, 4, 5, "footer"];
const [header, ...middleNumbers]: [string, ...number[]] = fullData.slice(
  0,
  -1
) as [string, ...number[]];
const footer: string = fullData[fullData.length - 1] as string;

console.log("\nDestructuration avec spread:");
console.log("header:", header); // "header"
console.log("middleNumbers:", middleNumbers); // [1, 2, 3, 4, 5]
console.log("footer:", footer); // "footer"

// ======================
// TYPES READONLY
// ======================

const readonlyTuple: readonly [number, number, number, number, number] = [
  1, 2, 3, 4, 5,
] as const;
const [readFirst, readSecond] = readonlyTuple;

console.log("\nReadonly destructuration:");
console.log("readFirst:", readFirst); // 1
console.log("readSecond:", readSecond); // 2
