/**
 * Exemple complet : let, const et var en TypeScript
 * 
 * Objectif :
 * - Montrer les différences de portée et de réassignation
 * - Illustrer les bonnes pratiques TypeScript
 */

// ======================
// 1. CONST (constantes)
// ======================
const APP_VERSION = "1.0.0"; // Jamais réassignable
const MAX_USERS = 100;

// Erreur classique :
// APP_VERSION = "2.0.0"; // ❌ TS2588: Cannot assign to 'APP_VERSION'

// Const avec objets/tableaux (mutation possible)
const user = { 
  name: "Alice", 
  age: 25 
};

user.age = 26; // ✅ OK (mutation interne)
// user = { name: "Bob" }; // ❌ Réassignation interdite

// ======================
// 2. LET (variables bloc)
// ======================
let counter = 0;
counter = 1; // ✅ Réassignation autorisée

// Portée de bloc
if (true) {
  let secret = "123";
  console.log(secret); // ✅ OK
}
// console.log(secret); // ❌ TS2304: secret n'existe pas ici

// Exemple classique avec une boucle
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(`let i: ${i}`)); // Affiche 0, 1, 2
}

// ======================
// 3. VAR (à éviter)
// ======================
var globalVar = "Je suis globale";

function testVar() {
  var functionScoped = "Je suis hoistée";
  
  if (true) {
    var leaked = "Je fuite hors du bloc";
  }
  
  console.log(leaked); // ✅ Affiche "Je fuite hors du bloc" (fuite de portée)
}

testVar();
// console.log(functionScoped); // ❌ Erreur (portée fonction)

// Problème classique avec var
for (var j = 0; j < 3; j++) {
  setTimeout(() => console.log(`var j: ${j}`)); // Affiche 3, 3, 3 !
}

// ======================
// 4. Comparaison avancée
// ======================
// Inférence de type avec const
const apiConfig = {
  url: "https://api.example.com",
  timeout: 5000
}; // Type INFÉRÉ : { url: string; timeout: number; }

// Let avec type explicite
let status1: "active" | "inactive" = "active";
status1 = "inactive"; // ✅
// status1 = "disabled"; // ❌ TS2322

// ======================
// 5. Bonnes pratiques
// ======================
// Préférer const par défaut
const DB_NAME = "my_app_db";

// Utiliser let uniquement si nécessaire
let retryCount = 0;
retryCount += 1;

// Jamais var (activer 'noVar' dans tsconfig.json)

console.log("\nRésumé :");
console.log("- const: pour valeurs fixes");
console.log("- let: pour variables modifiables");
console.log("- var: à bannir (portée fonction + hoisting)");