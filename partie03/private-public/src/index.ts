/**
 * Exemple TypeScript pour le projet: private-public
 * 
 * Démonstration des modificateurs d'accès private et public en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Modificateurs private/public");

// ============================================
// 1. PROPRIÉTÉS PRIVATE ET PUBLIC
// ============================================

class BankAccount {
    public accountNumber: string;           // Accessible partout
    public ownerName: string;              // Accessible partout
    private balance: number;               // Accessible uniquement dans la classe
    private pin: string;                   // Accessible uniquement dans la classe

    constructor(accountNumber: string, ownerName: string, initialBalance: number, pin: string) {
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = initialBalance;
        this.pin = pin;
    }

    // Méthode publique
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Dépôt de ${amount}€. Nouveau solde: ${this.balance}€`);
        }
    }

    // Méthode publique
    public withdraw(amount: number, pinInput: string): boolean {
        if (!this.validatePin(pinInput)) {
            console.log("PIN incorrect");
            return false;
        }

        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`Retrait de ${amount}€. Nouveau solde: ${this.balance}€`);
            return true;
        } else {
            console.log("Solde insuffisant ou montant invalide");
            return false;
        }
    }

    // Méthode publique qui utilise des méthodes privées
    public getBalance(pinInput: string): number | null {
        if (this.validatePin(pinInput)) {
            return this.balance;
        }
        console.log("PIN incorrect");
        return null;
    }

    // Méthode privée
    private validatePin(pinInput: string): boolean {
        return this.pin === pinInput;
    }
}

console.log("\n=== 1. Propriétés private et public ===");
const account = new BankAccount("123456", "Alice", 1000, "1234");

console.log("Numéro de compte:", account.accountNumber); // ✅ Public
console.log("Propriétaire:", account.ownerName);         // ✅ Public
// console.log("Solde:", account.balance);                // ❌ Erreur: private
// console.log("PIN:", account.pin);                      // ❌ Erreur: private

account.deposit(500);                    // ✅ Méthode publique
console.log("Solde:", account.getBalance("1234"));       // ✅ Via méthode publique
account.withdraw(200, "1234");          // ✅ Avec bon PIN
account.withdraw(100, "0000");          // ❌ Mauvais PIN

// ============================================
// 2. MÉTHODES PRIVATE ET PUBLIC
// ============================================

class Calculator {
    public result: number = 0;

    public add(value: number): Calculator {
        this.result = this.performOperation(this.result + value);
        return this;
    }

    public subtract(value: number): Calculator {
        this.result = this.performOperation(this.result - value);
        return this;
    }

    public multiply(value: number): Calculator {
        this.result = this.performOperation(this.result * value);
        return this;
    }

    public getResult(): number {
        return this.result;
    }

    public reset(): void {
        this.result = 0;
        this.logOperation("Reset");
    }

    // Méthode privée pour valider et formater le résultat
    private performOperation(value: number): number {
        const rounded = Math.round(value * 100) / 100; // 2 décimales
        this.logOperation(`Result: ${rounded}`);
        return rounded;
    }

    // Méthode privée pour le logging
    private logOperation(operation: string): void {
        console.log(`[Calculator] ${operation}`);
    }
}

console.log("\n=== 2. Méthodes private et public ===");
const calc = new Calculator();

calc.add(10)
    .multiply(2)
    .subtract(5);

console.log("Résultat final:", calc.getResult());
calc.reset();

// ============================================
// 3. PROTECTED AVEC HÉRITAGE
// ============================================

class Vehicle {
    public brand: string;
    protected enginePower: number;     // Accessible dans les classes filles
    private serialNumber: string;     // Uniquement dans cette classe

    constructor(brand: string, enginePower: number, serialNumber: string) {
        this.brand = brand;
        this.enginePower = enginePower;
        this.serialNumber = serialNumber;
    }

    public getInfo(): string {
        return `${this.brand} - ${this.enginePower}HP`;
    }

    protected startEngine(): void {
        console.log(`Démarrage du moteur ${this.enginePower}HP`);
    }

    private generateReport(): string {
        return `Report for ${this.serialNumber}`;
    }
}

class Car extends Vehicle {
    private doors: number;

    constructor(brand: string, enginePower: number, serialNumber: string, doors: number) {
        super(brand, enginePower, serialNumber);
        this.doors = doors;
    }

    public start(): void {
        console.log(`Démarrage de la voiture ${this.brand}`);
        this.startEngine(); // ✅ Accessible (protected)
        // this.generateReport(); // ❌ Erreur: private dans la classe parent
    }

    public getCarInfo(): string {
        return `${this.getInfo()} - ${this.doors} portes`;
        // this.enginePower est accessible (protected)
    }
}

console.log("\n=== 3. Protected avec héritage ===");
const car = new Car("BMW", 200, "ABC123", 4);
console.log("Info voiture:", car.getCarInfo());
car.start();

console.log("\n🎉 Exemples modificateurs d'accès terminés!");
