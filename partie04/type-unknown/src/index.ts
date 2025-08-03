/**
 * Exemple TypeScript pour le projet: type-unknown
 * 
 * Démonstration du type unknown en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Type unknown");

// ============================================
// 1. UNKNOWN VS ANY
// ============================================

let anyValue: any = "Hello";
let unknownValue: unknown = "Hello";

console.log("\n=== 1. Unknown vs Any ===");

// Avec 'any' - aucune vérification de type
console.log("Any value:", anyValue);
console.log("Any length:", anyValue.length); // OK mais dangereux
console.log("Any toUpperCase:", anyValue.toUpperCase()); // OK mais dangereux

// Avec 'unknown' - vérification de type requise
console.log("Unknown value:", unknownValue);
// console.log("Unknown length:", unknownValue.length); // Erreur !
// console.log("Unknown toUpperCase:", unknownValue.toUpperCase()); // Erreur !

// Il faut vérifier le type avant utilisation
if (typeof unknownValue === "string") {
    console.log("Unknown length (vérifié):", unknownValue.length);
    console.log("Unknown toUpperCase (vérifié):", unknownValue.toUpperCase());
}

// ============================================
// 2. VÉRIFICATION DE TYPE AVEC UNKNOWN
// ============================================

function processUnknownValue(value: unknown): string {
    // Vérification de type string
    if (typeof value === "string") {
        return `String: ${value.toUpperCase()}`;
    }
    
    // Vérification de type number
    if (typeof value === "number") {
        return `Number: ${value.toFixed(2)}`;
    }
    
    // Vérification de type boolean
    if (typeof value === "boolean") {
        return `Boolean: ${value ? "Vrai" : "Faux"}`;
    }
    
    // Vérification d'objet
    if (typeof value === "object" && value !== null) {
        return `Object: ${JSON.stringify(value)}`;
    }
    
    return "Type non supporté";
}

console.log("\n=== 2. Vérification de type ===");
console.log(processUnknownValue("hello"));
console.log(processUnknownValue(42.567));
console.log(processUnknownValue(true));
console.log(processUnknownValue({ name: "Alice", age: 30 }));
console.log(processUnknownValue(null));

// ============================================
// 3. TYPE GUARDS AVEC UNKNOWN
// ============================================

// Type guard pour vérifier si c'est un objet avec des propriétés spécifiques
function isUser(value: unknown): value is { name: string; age: number } {
    return (
        typeof value === "object" &&
        value !== null &&
        "name" in value &&
        "age" in value &&
        typeof (value as any).name === "string" &&
        typeof (value as any).age === "number"
    );
}

// Type guard pour tableau
function isArrayOfStrings(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(item => typeof item === "string");
}

function handleUserData(data: unknown): void {
    if (isUser(data)) {
        // TypeScript sait maintenant que data est { name: string; age: number }
        console.log(`Utilisateur: ${data.name}, âge: ${data.age}`);
    } else if (isArrayOfStrings(data)) {
        // TypeScript sait maintenant que data est string[]
        console.log(`Liste de strings: ${data.join(", ")}`);
    } else {
        console.log("Format de données non reconnu");
    }
}

console.log("\n=== 3. Type guards ===");
handleUserData({ name: "Bob", age: 25 });
handleUserData(["pomme", "banane", "orange"]);
handleUserData("simple string");

// ============================================
// 4. UNKNOWN AVEC API RESPONSES
// ============================================

// Simulation d'une réponse API
function fetchDataFromAPI(): Promise<unknown> {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulation de différents types de réponses
            const responses = [
                { users: [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }] },
                "Error: Server unavailable",
                { error: { code: 404, message: "Not found" } },
                [1, 2, 3, 4, 5]
            ];
            
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            resolve(randomResponse);
        }, 100);
    });
}

// Type guards pour les réponses API
function isUsersResponse(data: unknown): data is { users: Array<{ id: number; name: string }> } {
    return (
        typeof data === "object" &&
        data !== null &&
        "users" in data &&
        Array.isArray((data as any).users)
    );
}

function isErrorResponse(data: unknown): data is { error: { code: number; message: string } } {
    return (
        typeof data === "object" &&
        data !== null &&
        "error" in data &&
        typeof (data as any).error === "object"
    );
}

async function handleAPIResponse(): Promise<void> {
    try {
        const response = await fetchDataFromAPI();
        
        if (isUsersResponse(response)) {
            console.log("Utilisateurs reçus:", response.users);
        } else if (isErrorResponse(response)) {
            console.log("Erreur API:", response.error.message);
        } else if (typeof response === "string") {
            console.log("Message d'erreur:", response);
        } else {
            console.log("Réponse inattendue:", response);
        }
    } catch (error) {
        console.error("Erreur lors de la requête:", error);
    }
}

console.log("\n=== 4. Unknown avec API responses ===");
handleAPIResponse();

// ============================================
// 5. BONNES PRATIQUES AVEC UNKNOWN
// ============================================

console.log("\n=== 5. Bonnes pratiques ===");
console.log("✅ Utilisez 'unknown' plutôt que 'any' quand possible");
console.log("✅ Toujours vérifier le type avant utilisation");
console.log("✅ Créer des type guards pour des vérifications réutilisables");
console.log("✅ Utiliser 'unknown' pour les données externes (API, JSON.parse, etc.)");

// Exemple de fonction utilitaire pour JSON.parse sécurisé
function safeJsonParse(jsonString: string): unknown {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Erreur de parsing JSON:", error);
        return null;
    }
}

const jsonData = safeJsonParse('{"message": "Hello", "count": 42}');
console.log("JSON parsé:", jsonData);

console.log("\n🎉 Exemples type unknown terminés!");

