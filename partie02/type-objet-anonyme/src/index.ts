/**
 * Exemple TypeScript pour le projet: type-objet-anonyme
 *
 * Démonstration des types d'objets anonymes en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types objets anonymes");

// ============================================
// 1. OBJETS ANONYMES SIMPLES
// ============================================

const product: { name: string; price: number; inStock: boolean } = {
  name: "Laptop",
  price: 999.99,
  inStock: true,
};

console.log("\n=== 1. Objets anonymes simples ===");
console.log("Produit:", product);

// ============================================
// 2. FONCTIONS AVEC PARAMÈTRES OBJETS ANONYMES
// ============================================

function displayUser(user: { id: number; name: string; email?: string }): void {
  console.log(`ID: ${user.id}, Nom: ${user.name}`);
  if (user.email) {
    console.log(`Email: ${user.email}`);
  }
}

console.log("\n=== 2. Paramètres objets anonymes ===");
displayUser({ id: 1, name: "Alice", email: "alice@example.com" });
displayUser({ id: 2, name: "Bob" });

// ============================================
// 3. OBJETS AVEC MÉTHODES
// ============================================

const counter: {
  value: number;
  increment: () => void;
  getValue: () => number;
} = {
  value: 0,
  increment() {
    this.value++;
  },
  getValue() {
    return this.value;
  },
};

console.log("\n=== 3. Objets avec méthodes ===");
console.log(`Valeur initiale: ${counter.getValue()}`);
counter.increment();
counter.increment();
console.log(`Après 2 incréments: ${counter.getValue()}`);

console.log("\n🎉 Exemples objets anonymes terminés!");
