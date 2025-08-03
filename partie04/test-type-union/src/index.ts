/**
 * Exemple TypeScript pour le projet: test-type-union
 * 
 * Démonstration des tests de types union en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Test de types union");

// ============================================
// 1. TYPEOF POUR TYPES PRIMITIFS
// ============================================

type StringOrNumber = string | number;
type StringOrNumberOrBoolean = string | number | boolean;

function processValue(value: StringOrNumber): string {
    if (typeof value === "string") {
        // TypeScript sait que value est string ici
        return `String: ${value.toUpperCase()}`;
    } else {
        // TypeScript sait que value est number ici
        return `Number: ${value.toFixed(2)}`;
    }
}

function handleMultipleTypes(value: StringOrNumberOrBoolean): string {
    if (typeof value === "string") {
        return `Texte: ${value}`;
    } else if (typeof value === "number") {
        return `Nombre: ${value}`;
    } else {
        // TypeScript sait que value est boolean ici
        return `Booléen: ${value ? "Vrai" : "Faux"}`;
    }
}

console.log("\n=== 1. Tests avec typeof ===");
console.log(processValue("hello"));
console.log(processValue(42.567));

console.log(handleMultipleTypes("TypeScript"));
console.log(handleMultipleTypes(123));
console.log(handleMultipleTypes(true));

// ============================================
// 2. INSTANCEOF POUR LES CLASSES
// ============================================

class Dog {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    bark(): void {
        console.log(`${this.name} aboie: Woof!`);
    }
}

class Cat {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    meow(): void {
        console.log(`${this.name} miaule: Meow!`);
    }
}

type Pet = Dog | Cat;

function petAction(pet: Pet): void {
    if (pet instanceof Dog) {
        // TypeScript sait que pet est Dog ici
        pet.bark();
    } else {
        // TypeScript sait que pet est Cat ici
        pet.meow();
    }
}

function describePet(pet: Pet): string {
    if (pet instanceof Dog) {
        return `${pet.name} est un chien`;
    } else if (pet instanceof Cat) {
        return `${pet.name} est un chat`;
    }
    // Cette ligne ne sera jamais atteinte grâce à l'exhaustivité
    return "Animal inconnu";
}

console.log("\n=== 2. Tests avec instanceof ===");
const dog = new Dog("Rex");
const cat = new Cat("Minou");

petAction(dog);
petAction(cat);

console.log(describePet(dog));
console.log(describePet(cat));

// ============================================
// 3. IN POUR LES PROPRIÉTÉS D'OBJET
// ============================================

interface Circle {
    kind: "circle";
    radius: number;
}

interface Rectangle {
    kind: "rectangle";
    width: number;
    height: number;
}

interface Triangle {
    kind: "triangle";
    base: number;
    height: number;
}

type Shape = Circle | Rectangle | Triangle;

function calculateArea(shape: Shape): number {
    // Test avec 'in' operator
    if ("radius" in shape) {
        // TypeScript sait que shape est Circle ici
        return Math.PI * shape.radius * shape.radius;
    } else if ("width" in shape) {
        // TypeScript sait que shape est Rectangle ici
        return shape.width * shape.height;
    } else {
        // TypeScript sait que shape est Triangle ici
        return (shape.base * shape.height) / 2;
    }
}

function describeShape(shape: Shape): string {
    if ("radius" in shape) {
        return `Cercle de rayon ${shape.radius}`;
    } else if ("width" in shape && "height" in shape) {
        return `Rectangle ${shape.width}x${shape.height}`;
    } else if ("base" in shape) {
        return `Triangle base ${shape.base}, hauteur ${shape.height}`;
    }
    return "Forme inconnue";
}

console.log("\n=== 3. Tests avec 'in' operator ===");

const circle: Circle = { kind: "circle", radius: 5 };
const rectangle: Rectangle = { kind: "rectangle", width: 10, height: 6 };
const triangle: Triangle = { kind: "triangle", base: 8, height: 4 };

console.log(`${describeShape(circle)} - Aire: ${calculateArea(circle).toFixed(2)}`);
console.log(`${describeShape(rectangle)} - Aire: ${calculateArea(rectangle)}`);
console.log(`${describeShape(triangle)} - Aire: ${calculateArea(triangle)}`);

// ============================================
// 4. DISCRIMINATED UNIONS (PROPRIÉTÉ DISCRIMINANTE)
// ============================================

interface LoadingState {
    status: "loading";
    progress: number;
}

interface SuccessState {
    status: "success";
    data: any;
}

interface ErrorState {
    status: "error";
    message: string;
    code: number;
}

type AsyncState = LoadingState | SuccessState | ErrorState;

function handleAsyncState(state: AsyncState): string {
    // Test sur la propriété discriminante
    switch (state.status) {
        case "loading":
            // TypeScript sait que state est LoadingState ici
            return `Chargement en cours... ${state.progress}%`;
        
        case "success":
            // TypeScript sait que state est SuccessState ici
            return `Succès: ${JSON.stringify(state.data)}`;
        
        case "error":
            // TypeScript sait que state est ErrorState ici
            return `Erreur ${state.code}: ${state.message}`;
        
        default:
            // Cette ligne assure l'exhaustivité
            const exhaustiveCheck: never = state;
            return exhaustiveCheck;
    }
}

console.log("\n=== 4. Discriminated unions ===");

const loadingState: LoadingState = { status: "loading", progress: 65 };
const successState: SuccessState = { status: "success", data: { users: ["Alice", "Bob"] } };
const errorState: ErrorState = { status: "error", message: "Serveur indisponible", code: 500 };

console.log(handleAsyncState(loadingState));
console.log(handleAsyncState(successState));
console.log(handleAsyncState(errorState));

// ============================================
// 5. TYPE GUARDS PERSONNALISÉS
// ============================================

// Type guard personnalisé
function isString(value: unknown): value is string {
    return typeof value === "string";
}

function isNumber(value: unknown): value is number {
    return typeof value === "number";
}

function isCircle(shape: Shape): shape is Circle {
    return shape.kind === "circle";
}

function isRectangle(shape: Shape): shape is Rectangle {
    return shape.kind === "rectangle";
}

// Fonction qui utilise des type guards
function processUnknownValue(value: unknown): string {
    if (isString(value)) {
        return `String trouvée: ${value.length} caractères`;
    } else if (isNumber(value)) {
        return `Nombre trouvé: ${value.toFixed(2)}`;
    } else {
        return "Type non reconnu";
    }
}

function getShapeInfo(shape: Shape): string {
    if (isCircle(shape)) {
        return `Cercle - Aire: ${calculateArea(shape).toFixed(2)}`;
    } else if (isRectangle(shape)) {
        return `Rectangle - Aire: ${calculateArea(shape)}`;
    } else {
        return `Triangle - Aire: ${calculateArea(shape)}`;
    }
}

console.log("\n=== 5. Type guards personnalisés ===");

console.log(processUnknownValue("Hello TypeScript"));
console.log(processUnknownValue(3.14159));
console.log(processUnknownValue(true));

console.log(getShapeInfo(circle));
console.log(getShapeInfo(rectangle));
console.log(getShapeInfo(triangle));

console.log("\n🎉 Exemples test de types union terminés!");

