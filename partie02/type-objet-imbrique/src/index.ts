/**
 * Exemple TypeScript pour le projet: type-objet-imbrique
 *
 * Démonstration des types d'objets imbriqués en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Types objets imbriqués");

// ============================================
// 1. OBJETS SIMPLES IMBRIQUÉS
// ============================================

const person: {
  name: string;
  address: {
    street: string;
    city: string;
    zipCode: string;
  };
} = {
  name: "Alice",
  address: {
    street: "123 Main St",
    city: "Paris",
    zipCode: "75001",
  },
};

console.log("\n=== 1. Objets imbriqués simples ===");
console.log(`Nom: ${person.name}`);
console.log(`Adresse: ${person.address.street}, ${person.address.city}`);

// ============================================
// 2. OBJETS AVEC TABLEAUX IMBRIQUÉS
// ============================================

const company: {
  name: string;
  employees: {
    name: string;
    role: string;
    skills: string[];
  }[];
} = {
  name: "TechCorp",
  employees: [
    {
      name: "Bob",
      role: "Developer",
      skills: ["JavaScript", "TypeScript", "React"],
    },
    {
      name: "Carol",
      role: "Designer",
      skills: ["Figma", "Photoshop"],
    },
  ],
};

console.log("\n=== 2. Objets avec tableaux imbriqués ===");
console.log(`Entreprise: ${company.name}`);
company.employees.forEach((emp) => {
  console.log(`- ${emp.name} (${emp.role}): ${emp.skills.join(", ")}`);
});

// ============================================
// 3. OBJETS PROFONDÉMENT IMBRIQUÉS
// ============================================

const order: {
  id: string;
  customer: {
    name: string;
    contact: {
      email: string;
      phone: string;
    };
  };
  items: {
    product: {
      name: string;
      category: string;
    };
    quantity: number;
    price: number;
  }[];
} = {
  id: "ORDER-001",
  customer: {
    name: "Alice",
    contact: {
      email: "alice@example.com",
      phone: "+33123456789",
    },
  },
  items: [
    {
      product: {
        name: "Laptop",
        category: "Electronics",
      },
      quantity: 1,
      price: 999.99,
    },
  ],
};

console.log("\n=== 3. Objets profondément imbriqués ===");
console.log(`Commande: ${order.id}`);
console.log(`Client: ${order.customer.name} (${order.customer.contact.email})`);
order.items.forEach((item) => {
  console.log(`- ${item.product.name}: ${item.quantity} x ${item.price}€`);
});

console.log("\n🎉 Exemples objets imbriqués terminés!");
