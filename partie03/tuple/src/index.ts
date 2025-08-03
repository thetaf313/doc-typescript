/**
 * Exemple TypeScript pour le projet: tuple
 *
 * Démonstration des tuples en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Tuples");

// ============================================
// 1. TUPLE BASIQUE
// ============================================

// Tuple avec types fixes et ordre défini
let userInfo: [string, number, boolean] = ["Alice", 25, true];

console.log("\n=== 1. Tuple basique ===");
console.log("Nom:", userInfo[0]);
console.log("Âge:", userInfo[1]);
console.log("Actif:", userInfo[2]);

// Déstructuration de tuple
const [userName, age, isActive] = userInfo;
console.log(
  `Déstructuré: ${userName}, ${age} ans, ${isActive ? "actif" : "inactif"}`
);

// ============================================
// 2. TUPLE AVEC LABELS
// ============================================

// Tuple avec noms explicites (TypeScript 4.0+)
type Point = [x: number, y: number];
type ColorPoint = [x: number, y: number, color: string];

const point: Point = [10, 20];
const colorPoint: ColorPoint = [5, 15, "red"];

console.log("\n=== 2. Tuple avec labels ===");
console.log(`Point: x=${point[0]}, y=${point[1]}`);
console.log(
  `Color Point: x=${colorPoint[0]}, y=${colorPoint[1]}, color=${colorPoint[2]}`
);

// ============================================
// 3. TUPLE AVEC ÉLÉMENTS OPTIONNELS
// ============================================

// Tuple avec éléments optionnels et rest
type ApiResponse = [status: number, message: string, data?: any];
type Coordinates = [x: number, y: number, z?: number];

const response1: ApiResponse = [200, "Success"];
const response2: ApiResponse = [200, "Success", { users: ["Alice", "Bob"] }];

const point2D: Coordinates = [10, 20];
const point3D: Coordinates = [10, 20, 30];

console.log("\n=== 3. Tuple avec éléments optionnels ===");
console.log("Response 1:", response1);
console.log("Response 2:", response2);
console.log("Point 2D:", point2D);
console.log("Point 3D:", point3D);

// Fonction retournant un tuple
function divideWithRemainder(
  a: number,
  b: number
): [quotient: number, remainder: number] {
  return [Math.floor(a / b), a % b];
}

const [quotient, remainder] = divideWithRemainder(17, 5);
console.log(`17 ÷ 5 = ${quotient} reste ${remainder}`);

console.log("\n🎉 Exemples tuples terminés!");
