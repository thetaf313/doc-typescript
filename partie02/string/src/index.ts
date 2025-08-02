/**
 * Exemple TypeScript pour le projet: string
 *
 * Démonstration du type string en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - String");

// ============================================
// 1. DÉCLARATION DE VARIABLES STRING
// ============================================

const firstName: string = "Alice";
const lastName: string = "Dupont";
const fullName: string = `${firstName} ${lastName}`;

console.log("\n=== 1. Variables string ===");
console.log(`Prénom: ${firstName}`);
console.log(`Nom: ${lastName}`);
console.log(`Nom complet: ${fullName}`);

// ============================================
// 2. MÉTHODES DE STRING
// ============================================

const message: string = "Bonjour TypeScript";

console.log("\n=== 2. Méthodes de string ===");
console.log(`Message: ${message}`);
console.log(`Longueur: ${message.length}`);
console.log(`Majuscules: ${message.toUpperCase()}`);
console.log(`Minuscules: ${message.toLowerCase()}`);
console.log(`Contient "Type": ${message.includes("Type")}`);

// ============================================
// 3. TEMPLATE LITERALS
// ============================================

const userName: string = "Bob";
const age: number = 30;
const isActive: boolean = true;

console.log("\n=== 3. Template literals ===");
console.log(`Utilisateur: ${userName}`);
console.log(`Age: ${age} ans`);
console.log(`Statut: ${isActive ? "Actif" : "Inactif"}`);

const multiline: string = `
Ceci est un texte
sur plusieurs lignes
avec TypeScript
`;
console.log("Multiligne:", multiline.trim());

console.log("\n🎉 Exemples string terminés!");
