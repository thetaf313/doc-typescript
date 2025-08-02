/**
 * Exemple TypeScript pour le projet: type-union
 *
 * Démonstration des types union en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Type Union");

// ============================================
// 1. UNION DE TYPES SIMPLES
// ============================================

let value: string | number;
value = "hello";
console.log("\n=== 1. Union de types simples ===");
console.log(`String: ${value}`);

value = 42;
console.log(`Number: ${value}`);

// ============================================
// 2. FONCTIONS AVEC UNION
// ============================================

function formatValue(input: string | number): string {
  if (typeof input === "string") {
    return `Text: ${input.toUpperCase()}`;
  } else {
    return `Number: ${input.toFixed(2)}`;
  }
}

console.log("\n=== 2. Fonctions avec union ===");
console.log(formatValue("hello"));
console.log(formatValue(3.14159));

// ============================================
// 3. UNION AVEC OBJETS
// ============================================

type Status = "loading" | "success" | "error";

interface LoadingState {
  status: "loading";
}

interface SuccessState {
  status: "success";
  data: string;
}

interface ErrorState {
  status: "error";
  message: string;
}

type AppState = LoadingState | SuccessState | ErrorState;

function handleState(state: AppState): void {
  switch (state.status) {
    case "loading":
      console.log("Chargement en cours...");
      break;
    case "success":
      console.log(`Succès: ${state.data}`);
      break;
    case "error":
      console.log(`Erreur: ${state.message}`);
      break;
  }
}

console.log("\n=== 3. Union avec objets ===");
handleState({ status: "loading" });
handleState({ status: "success", data: "Données chargées" });
handleState({ status: "error", message: "Connexion échouée" });

console.log("\n🎉 Exemples type union terminés!");
