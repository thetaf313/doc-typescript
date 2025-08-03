/**
 * Exemple TypeScript pour le projet: propriete-de-discrimination-type-union
 * 
 * Démonstration des propriétés de discrimination dans les types union
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Propriétés de discrimination");

// ============================================
// 1. DISCRIMINATED UNION BASIQUE
// ============================================

interface Rectangle {
    kind: "rectangle"; // Propriété discriminante
    width: number;
    height: number;
}

interface Circle {
    kind: "circle"; // Propriété discriminante
    radius: number;
}

interface Triangle {
    kind: "triangle"; // Propriété discriminante
    base: number;
    height: number;
}

type Shape = Rectangle | Circle | Triangle;

function calculateArea(shape: Shape): number {
    switch (shape.kind) { // TypeScript utilise 'kind' pour discriminer
        case "rectangle":
            // TypeScript sait que shape est Rectangle ici
            return shape.width * shape.height;
        
        case "circle":
            // TypeScript sait que shape est Circle ici
            return Math.PI * shape.radius * shape.radius;
        
        case "triangle":
            // TypeScript sait que shape est Triangle ici
            return (shape.base * shape.height) / 2;
        
        default:
            // Cette ligne assure l'exhaustivité
            const exhaustiveCheck: never = shape;
            return exhaustiveCheck;
    }
}

function describeShape(shape: Shape): string {
    switch (shape.kind) {
        case "rectangle":
            return `Rectangle de ${shape.width}x${shape.height}`;
        case "circle":
            return `Cercle de rayon ${shape.radius}`;
        case "triangle":
            return `Triangle base ${shape.base}, hauteur ${shape.height}`;
        default:
            const exhaustiveCheck: never = shape;
            return exhaustiveCheck;
    }
}

console.log("\n=== 1. Discriminated union basique ===");

const rectangle: Rectangle = { kind: "rectangle", width: 10, height: 5 };
const circle: Circle = { kind: "circle", radius: 3 };
const triangle: Triangle = { kind: "triangle", base: 6, height: 4 };

console.log(`${describeShape(rectangle)} - Aire: ${calculateArea(rectangle)}`);
console.log(`${describeShape(circle)} - Aire: ${calculateArea(circle).toFixed(2)}`);
console.log(`${describeShape(triangle)} - Aire: ${calculateArea(triangle)}`);

// ============================================
// 2. ÉTATS D'APPLICATION AVEC DISCRIMINATION
// ============================================

interface LoadingState {
    status: "loading";
    message: string;
    progress: number;
}

interface SuccessState {
    status: "success";
    data: any;
    timestamp: Date;
}

interface ErrorState {
    status: "error";
    errorMessage: string;
    errorCode: number;
    retryable: boolean;
}

type AppState = LoadingState | SuccessState | ErrorState;

function handleAppState(state: AppState): string {
    switch (state.status) {
        case "loading":
            return `⏳ Chargement: ${state.message} (${state.progress}%)`;
        
        case "success":
            return `✅ Succès: Données reçues à ${state.timestamp.toLocaleTimeString()}`;
        
        case "error":
            const retryText = state.retryable ? " (Retry possible)" : " (Erreur fatale)";
            return `❌ Erreur ${state.errorCode}: ${state.errorMessage}${retryText}`;
        
        default:
            const exhaustiveCheck: never = state;
            return exhaustiveCheck;
    }
}

function canRetry(state: AppState): boolean {
    return state.status === "error" && state.retryable;
}

console.log("\n=== 2. États d'application ===");

const loadingState: LoadingState = {
    status: "loading",
    message: "Chargement des données...",
    progress: 75
};

const successState: SuccessState = {
    status: "success",
    data: { users: ["Alice", "Bob"] },
    timestamp: new Date()
};

const errorState: ErrorState = {
    status: "error",
    errorMessage: "Connexion échouée",
    errorCode: 500,
    retryable: true
};

console.log(handleAppState(loadingState));
console.log(handleAppState(successState));
console.log(handleAppState(errorState));
console.log("Peut réessayer:", canRetry(errorState));

// ============================================
// 3. ÉVÉNEMENTS AVEC TYPES DISCRIMINÉS
// ============================================

interface UserLoginEvent {
    type: "user_login";
    userId: string;
    timestamp: Date;
    sessionId: string;
}

interface UserLogoutEvent {
    type: "user_logout";
    userId: string;
    timestamp: Date;
    duration: number; // durée de session en minutes
}

interface PageViewEvent {
    type: "page_view";
    userId: string;
    timestamp: Date;
    page: string;
    referrer?: string;
}

interface PurchaseEvent {
    type: "purchase";
    userId: string;
    timestamp: Date;
    productId: string;
    amount: number;
    currency: string;
}

type AnalyticsEvent = UserLoginEvent | UserLogoutEvent | PageViewEvent | PurchaseEvent;

function processEvent(event: AnalyticsEvent): void {
    const baseLog = `[${event.timestamp.toISOString()}] User ${event.userId}`;
    
    switch (event.type) {
        case "user_login":
            console.log(`${baseLog} logged in (Session: ${event.sessionId})`);
            break;
        
        case "user_logout":
            console.log(`${baseLog} logged out (Session duration: ${event.duration}min)`);
            break;
        
        case "page_view":
            const referrerText = event.referrer ? ` from ${event.referrer}` : "";
            console.log(`${baseLog} viewed page ${event.page}${referrerText}`);
            break;
        
        case "purchase":
            console.log(`${baseLog} purchased ${event.productId} for ${event.amount} ${event.currency}`);
            break;
        
        default:
            const exhaustiveCheck: never = event;
            throw new Error(`Unhandled event type: ${exhaustiveCheck}`);
    }
}

function getEventMetrics(events: AnalyticsEvent[]): {
    logins: number;
    logouts: number;
    pageViews: number;
    purchases: number;
    totalRevenue: number;
} {
    const metrics = {
        logins: 0,
        logouts: 0,
        pageViews: 0,
        purchases: 0,
        totalRevenue: 0
    };
    
    events.forEach(event => {
        switch (event.type) {
            case "user_login":
                metrics.logins++;
                break;
            case "user_logout":
                metrics.logouts++;
                break;
            case "page_view":
                metrics.pageViews++;
                break;
            case "purchase":
                metrics.purchases++;
                metrics.totalRevenue += event.amount;
                break;
        }
    });
    
    return metrics;
}

console.log("\n=== 3. Événements analytiques ===");

const events: AnalyticsEvent[] = [
    {
        type: "user_login",
        userId: "user_123",
        timestamp: new Date(),
        sessionId: "session_abc"
    },
    {
        type: "page_view",
        userId: "user_123",
        timestamp: new Date(),
        page: "/home",
        referrer: "/login"
    },
    {
        type: "purchase",
        userId: "user_123",
        timestamp: new Date(),
        productId: "prod_456",
        amount: 29.99,
        currency: "EUR"
    },
    {
        type: "user_logout",
        userId: "user_123",
        timestamp: new Date(),
        duration: 45
    }
];

events.forEach(processEvent);

const metrics = getEventMetrics(events);
console.log("\nMétriques:", metrics);

// ============================================
// 4. API RESPONSES AVEC DISCRIMINATION
// ============================================

interface SuccessResponse<T> {
    success: true;
    data: T;
    message?: string;
}

interface ErrorResponse {
    success: false;
    error: {
        code: string;
        message: string;
        details?: any;
    };
}

type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;

function handleApiResponse<T>(response: ApiResponse<T>): T | null {
    if (response.success) {
        // TypeScript sait que response est SuccessResponse<T>
        console.log("✅ Succès:", response.message || "Opération réussie");
        return response.data;
    } else {
        // TypeScript sait que response est ErrorResponse
        console.error(`❌ Erreur ${response.error.code}: ${response.error.message}`);
        if (response.error.details) {
            console.error("Détails:", response.error.details);
        }
        return null;
    }
}

function isSuccessResponse<T>(response: ApiResponse<T>): response is SuccessResponse<T> {
    return response.success === true;
}

console.log("\n=== 4. API Responses ===");

const successResponse: ApiResponse<{ id: number; name: string }> = {
    success: true,
    data: { id: 1, name: "Alice" },
    message: "Utilisateur récupéré avec succès"
};

const errorResponse: ApiResponse<any> = {
    success: false,
    error: {
        code: "NOT_FOUND",
        message: "Utilisateur non trouvé",
        details: { searchedId: 999 }
    }
};

const userData = handleApiResponse(successResponse);
const errorData = handleApiResponse(errorResponse);

console.log("Données utilisateur:", userData);
console.log("Données d'erreur:", errorData);

// Utilisation du type guard
if (isSuccessResponse(successResponse)) {
    console.log("ID utilisateur:", successResponse.data.id);
}

console.log("\n🎉 Exemples propriétés de discrimination terminés!");

