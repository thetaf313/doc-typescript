/**
 * Exemple TypeScript pour le projet: attributs-et-methodes-classe
 *
 * Démonstration des attributs et méthodes de classe en TypeScript
 *
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log(
  "🎯 Démarrage du projet TypeScript - Attributs et méthodes de classe"
);

// ============================================
// 1. ATTRIBUTS DE CLASSE (PROPRIÉTÉS STATIQUES)
// ============================================

class MathUtils {
  // Attribut statique - partagé par toutes les instances
  static PI: number = 3.14159;
  static version: string = "1.0.0";

  // Compteur d'instances
  static instanceCount: number = 0;

  // Propriété d'instance
  private id: number;

  constructor() {
    MathUtils.instanceCount++;
    this.id = MathUtils.instanceCount;
  }

  getId(): number {
    return this.id;
  }

  // Méthode statique - peut être appelée sans créer d'instance
  static calculateCircleArea(radius: number): number {
    return MathUtils.PI * radius * radius;
  }

  static getInfo(): string {
    return `MathUtils v${MathUtils.version} - ${MathUtils.instanceCount} instances créées`;
  }
}

console.log("\n=== 1. Attributs et méthodes statiques ===");
console.log("PI:", MathUtils.PI);
console.log("Version:", MathUtils.version);
console.log("Aire d'un cercle (r=5):", MathUtils.calculateCircleArea(5));

const math1 = new MathUtils();
const math2 = new MathUtils();

console.log("Instance 1 ID:", math1.getId());
console.log("Instance 2 ID:", math2.getId());
console.log("Info classe:", MathUtils.getInfo());

// ============================================
// 2. MODIFICATEURS D'ACCÈS
// ============================================

class BankAccount {
  // Public - accessible partout (par défaut)
  public accountNumber: string;

  // Private - accessible uniquement dans cette classe
  private balance: number;

  // Protected - accessible dans cette classe et ses sous-classes
  protected accountType: string;

  // Readonly - ne peut être modifié après initialisation
  readonly createdAt: Date;

  constructor(
    accountNumber: string,
    initialBalance: number,
    accountType: string
  ) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.accountType = accountType;
    this.createdAt = new Date();
  }

  // Méthode publique
  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Dépôt de ${amount}€. Nouveau solde: ${this.balance}€`);
    }
  }

  // Méthode publique
  public getBalance(): number {
    return this.balance;
  }

  // Méthode privée - utilisée uniquement en interne
  private validateAmount(amount: number): boolean {
    return amount > 0 && amount <= this.balance;
  }

  // Méthode publique qui utilise la méthode privée
  public withdraw(amount: number): boolean {
    if (this.validateAmount(amount)) {
      this.balance -= amount;
      console.log(`Retrait de ${amount}€. Nouveau solde: ${this.balance}€`);
      return true;
    }
    console.log("Montant invalide ou insuffisant");
    return false;
  }

  // Méthode protégée - accessible aux sous-classes
  protected getAccountInfo(): string {
    return `Compte ${this.accountType}: ${this.accountNumber}`;
  }
}

console.log("\n=== 2. Modificateurs d'accès ===");
const account = new BankAccount("FR123456789", 1000, "Épargne");

console.log("Numéro de compte:", account.accountNumber); // Public - OK
console.log("Solde initial:", account.getBalance());

account.deposit(500);
account.withdraw(200);
// console.log(account.balance); // Erreur ! Private
// account.validateAmount(100); // Erreur ! Private

// ============================================
// 3. HÉRITAGE ET MÉTHODES
// ============================================

class PremiumAccount extends BankAccount {
  private creditLimit: number;

  constructor(
    accountNumber: string,
    initialBalance: number,
    creditLimit: number
  ) {
    super(accountNumber, initialBalance, "Premium"); // Appel du constructeur parent
    this.creditLimit = creditLimit;
  }

  // Override - redéfinition d'une méthode
  public withdraw(amount: number): boolean {
    const availableFunds = this.getBalance() + this.creditLimit;

    if (amount > 0 && amount <= availableFunds) {
      // Accès à la méthode protégée du parent
      console.log(`Retrait premium sur ${this.getAccountInfo()}`);
      return super.withdraw(amount); // Appel de la méthode parent
    }

    console.log("Montant dépasse la limite de crédit");
    return false;
  }

  public getCreditInfo(): string {
    return `Limite de crédit: ${this.creditLimit}€`;
  }
}

console.log("\n=== 3. Héritage et méthodes ===");
const premiumAccount = new PremiumAccount("FR987654321", 500, 1000);

console.log("Compte premium créé");
console.log(premiumAccount.getCreditInfo());

premiumAccount.deposit(200);
premiumAccount.withdraw(800); // Utilise le découvert autorisé

console.log("\n🎉 Exemples attributs et méthodes de classe terminés!");
