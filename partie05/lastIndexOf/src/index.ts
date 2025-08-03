/**
 * Exemple TypeScript : Méthode lastIndexOf()
 * Trouve l'index de la dernière occurrence d'un élément
 */

console.log("🎯 Méthode lastIndexOf() - Dernière occurrence");

// 1. Recherche de la dernière occurrence
const nombres: number[] = [10, 20, 30, 20, 40, 20];
const dernierIndex20 = nombres.lastIndexOf(20);
console.log("Dernier index de 20:", dernierIndex20); // 5

// 2. Comparaison avec indexOf
const premierIndex20 = nombres.indexOf(20);
console.log("Premier index de 20:", premierIndex20); // 1
console.log("Dernier index de 20:", dernierIndex20); // 5

// 3. Recherche dans des chaînes
const mots: string[] = ["chat", "chien", "chat", "oiseau", "chat"];
const dernierChat = mots.lastIndexOf("chat");
console.log("Dernier 'chat' à l'index:", dernierChat); // 4

// 4. Recherche à partir d'une position (vers l'arrière)
const indexChatAvant = mots.lastIndexOf("chat", 3);
console.log("Dernier 'chat' avant index 3:", indexChatAvant); // 2

// 5. Élément non trouvé
const indexInexistant = nombres.lastIndexOf(99);
console.log("Index de 99:", indexInexistant); // -1

