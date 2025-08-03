/**
 * Exemple TypeScript pour le projet: param-fn-par-defaut
 * 
 * Démonstration des paramètres de fonction par défaut en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Paramètres par défaut");

// ============================================
// 1. PARAMÈTRES PAR DÉFAUT BASIQUES
// ============================================

function greet(name: string = "Invité", age: number = 0): string {
    if (age > 0) {
        return `Bonjour ${name}, vous avez ${age} ans`;
    }
    return `Bonjour ${name}`;
}

function createUser(
    name: string,
    email: string,
    role: string = "user",
    isActive: boolean = true
): { name: string; email: string; role: string; isActive: boolean } {
    return { name, email, role, isActive };
}

console.log("\n=== 1. Paramètres par défaut basiques ===");
console.log(greet()); // Tous les défauts
console.log(greet("Alice")); // Nom fourni, âge par défaut
console.log(greet("Bob", 30)); // Tous les paramètres fournis

console.log(createUser("Charlie", "charlie@example.com"));
console.log(createUser("Diana", "diana@example.com", "admin"));
console.log(createUser("Eve", "eve@example.com", "moderator", false));

// ============================================
// 2. PARAMÈTRES PAR DÉFAUT AVEC OBJETS
// ============================================

interface ConnectionConfig {
    host?: string;
    port?: number;
    timeout?: number;
    retries?: number;
}

function connectToDatabase(config: ConnectionConfig = {}): string {
    const {
        host = "localhost",
        port = 5432,
        timeout = 5000,
        retries = 3
    } = config;
    
    return `Connexion à ${host}:${port} (timeout: ${timeout}ms, retries: ${retries})`;
}

// Alternative avec paramètres par défaut dans la fonction
function createConnection(
    host: string = "localhost",
    port: number = 5432,
    options: { timeout?: number; ssl?: boolean } = {}
): string {
    const { timeout = 3000, ssl = false } = options;
    const protocol = ssl ? "sslmode=require" : "sslmode=disable";
    
    return `postgresql://${host}:${port}/database?${protocol}&timeout=${timeout}`;
}

console.log("\n=== 2. Paramètres par défaut avec objets ===");
console.log(connectToDatabase());
console.log(connectToDatabase({ host: "prod-server", port: 3306 }));
console.log(connectToDatabase({ timeout: 10000, retries: 5 }));

console.log(createConnection());
console.log(createConnection("server.com"));
console.log(createConnection("secure.com", 5433, { ssl: true, timeout: 8000 }));

// ============================================
// 3. PARAMÈTRES PAR DÉFAUT AVEC FONCTIONS
// ============================================

// Fonction par défaut comme paramètre
function processItems<T>(
    items: T[],
    processor: (item: T) => string = (item) => String(item),
    filter: (item: T) => boolean = () => true
): string[] {
    return items.filter(filter).map(processor);
}

// Logger avec fonction par défaut
function logMessage(
    message: string,
    level: "info" | "warn" | "error" = "info",
    formatter: (msg: string, lvl: string) => string = (msg, lvl) => `[${lvl.toUpperCase()}] ${msg}`
): void {
    console.log(formatter(message, level));
}

console.log("\n=== 3. Paramètres fonction par défaut ===");

const numbers = [1, 2, 3, 4, 5];
console.log("Traitement par défaut:", processItems(numbers));
console.log("Traitement personnalisé:", processItems(
    numbers, 
    n => `Num: ${n}`, 
    n => n % 2 === 0
));

logMessage("Système démarré");
logMessage("Attention: Mémoire faible", "warn");
logMessage("Erreur critique", "error", (msg, lvl) => `🚨 ${lvl}: ${msg}`);

// ============================================
// 4. PARAMÈTRES PAR DÉFAUT CALCULÉS
// ============================================

function getCurrentTimestamp(): Date {
    console.log("Génération du timestamp...");
    return new Date();
}

function createLogEntry(
    message: string,
    timestamp: Date = getCurrentTimestamp(), // Calculé à chaque appel
    source: string = "application"
): { message: string; timestamp: Date; source: string } {
    return { message, timestamp, source };
}

// Utilisation d'une fonction fléchée pour calculer une valeur par défaut
function generateId(): string {
    return Math.random().toString(36).substr(2, 9);
}

function createTask(
    title: string,
    id: string = generateId(),
    priority: number = Math.floor(Math.random() * 5) + 1
): { id: string; title: string; priority: number } {
    return { id, title, priority };
}

console.log("\n=== 4. Paramètres par défaut calculés ===");

console.log("Log 1:", createLogEntry("Premier message"));
// Petite pause pour voir la différence de timestamp
setTimeout(() => {
    console.log("Log 2:", createLogEntry("Deuxième message"));
}, 100);

console.log("Tâche 1:", createTask("Faire les courses"));
console.log("Tâche 2:", createTask("Réviser TypeScript"));

// ============================================
// 5. BONNES PRATIQUES
// ============================================

// ❌ Éviter - paramètre obligatoire après paramètre optionnel
// function badFunction(optional: string = "default", required: string): string {
//     return `${optional} ${required}`;
// }

// ✅ Bon - paramètres optionnels à la fin
function goodFunction(required: string, optional: string = "default"): string {
    return `${required} ${optional}`;
}

// ✅ Alternative - utiliser un objet d'options
function flexibleFunction(
    required: string,
    options: {
        optional1?: string;
        optional2?: number;
        optional3?: boolean;
    } = {}
): string {
    const { optional1 = "default", optional2 = 0, optional3 = false } = options;
    return `${required} - ${optional1}, ${optional2}, ${optional3}`;
}

console.log("\n=== 5. Bonnes pratiques ===");
console.log(goodFunction("test"));
console.log(goodFunction("test", "personnalisé"));

console.log(flexibleFunction("exemple"));
console.log(flexibleFunction("exemple", { optional1: "custom", optional3: true }));

console.log("\n🎉 Exemples paramètres par défaut terminés!");

