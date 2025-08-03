/**
 * Exemple TypeScript pour le projet: constructeur-prive
 * 
 * Démonstration des constructeurs privés en TypeScript (Pattern Singleton)
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Constructeurs privés");

// ============================================
// 1. PATTERN SINGLETON
// ============================================

class DatabaseConnection {
    private static instance: DatabaseConnection;
    private isConnected: boolean = false;

    // Constructeur privé - impossible d'instancier directement
    private constructor(private connectionString: string) {
        console.log(`Database connection created: ${connectionString}`);
    }

    // Méthode statique pour obtenir l'instance unique
    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection("postgresql://localhost:5432/mydb");
        }
        return DatabaseConnection.instance;
    }

    public connect(): void {
        if (!this.isConnected) {
            this.isConnected = true;
            console.log("Database connected");
        } else {
            console.log("Already connected");
        }
    }

    public disconnect(): void {
        this.isConnected = false;
        console.log("Database disconnected");
    }

    public getStatus(): string {
        return this.isConnected ? "Connected" : "Disconnected";
    }
}

console.log("\n=== 1. Pattern Singleton ===");
// const db = new DatabaseConnection("..."); // ❌ Erreur: constructeur privé

const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();

console.log("Same instance?", db1 === db2); // true

db1.connect();
console.log("DB1 status:", db1.getStatus());
console.log("DB2 status:", db2.getStatus()); // Même statut car même instance

// ============================================
// 2. FACTORY PATTERN AVEC CONSTRUCTEUR PRIVÉ
// ============================================

class Logger {
    private static instances: Map<string, Logger> = new Map();

    private constructor(
        private name: string,
        private level: "debug" | "info" | "warn" | "error"
    ) {}

    public static getLogger(name: string, level: "debug" | "info" | "warn" | "error" = "info"): Logger {
        const key = `${name}-${level}`;
        if (!Logger.instances.has(key)) {
            Logger.instances.set(key, new Logger(name, level));
        }
        return Logger.instances.get(key)!;
    }

    public log(message: string): void {
        console.log(`[${this.level.toUpperCase()}] ${this.name}: ${message}`);
    }

    public static getInstanceCount(): number {
        return Logger.instances.size;
    }
}

console.log("\n=== 2. Factory pattern avec constructeur privé ===");
const appLogger = Logger.getLogger("App", "info");
const dbLogger = Logger.getLogger("Database", "debug");
const appLogger2 = Logger.getLogger("App", "info"); // Même instance

appLogger.log("Application started");
dbLogger.log("Connection established");

console.log("Same app logger?", appLogger === appLogger2); // true
console.log("Total logger instances:", Logger.getInstanceCount());

// ============================================
// 3. CLASSE UTILITAIRE AVEC CONSTRUCTEUR PRIVÉ
// ============================================

class MathUtils {
    // Constructeur privé pour empêcher l'instanciation
    private constructor() {
        throw new Error("MathUtils is a utility class and cannot be instantiated");
    }

    public static PI = 3.14159;

    public static add(a: number, b: number): number {
        return a + b;
    }

    public static multiply(a: number, b: number): number {
        return a * b;
    }

    public static circleArea(radius: number): number {
        return MathUtils.PI * radius * radius;
    }

    public static factorial(n: number): number {
        if (n <= 1) return 1;
        return n * MathUtils.factorial(n - 1);
    }
}

console.log("\n=== 3. Classe utilitaire avec constructeur privé ===");
// const math = new MathUtils(); // ❌ Erreur: constructeur privé

console.log("Add 5 + 3 =", MathUtils.add(5, 3));
console.log("Circle area (r=5) =", MathUtils.circleArea(5));
console.log("Factorial of 5 =", MathUtils.factorial(5));
console.log("PI =", MathUtils.PI);

console.log("\n🎉 Exemples constructeurs privés terminés!");
