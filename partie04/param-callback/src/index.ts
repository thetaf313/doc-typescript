/**
 * Exemple TypeScript pour le projet: param-callback
 * 
 * Démonstration des paramètres callback en TypeScript
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript - Paramètres callback");

// ============================================
// 1. CALLBACK BASIQUE
// ============================================

// Fonction qui prend un callback simple
function processData(data: string[], callback: (item: string) => void): void {
    console.log("Traitement des données...");
    data.forEach(callback);
}

// Fonction qui retourne une valeur via callback
function fetchUser(id: number, callback: (user: { id: number; name: string } | null) => void): void {
    // Simulation d'une requête asynchrone
    setTimeout(() => {
        if (id > 0) {
            callback({ id, name: `Utilisateur ${id}` });
        } else {
            callback(null);
        }
    }, 100);
}

console.log("\n=== 1. Callbacks basiques ===");

const names = ["Alice", "Bob", "Charlie"];
processData(names, (name) => {
    console.log(`Bonjour ${name}!`);
});

fetchUser(1, (user) => {
    if (user) {
        console.log("Utilisateur trouvé:", user);
    } else {
        console.log("Utilisateur non trouvé");
    }
});

// ============================================
// 2. CALLBACKS AVEC GESTION D'ERREURS
// ============================================

// Pattern callback Node.js (error-first)
type ErrorFirstCallback<T> = (error: Error | null, result?: T) => void;

function readFile(filename: string, callback: ErrorFirstCallback<string>): void {
    setTimeout(() => {
        if (filename.endsWith('.txt')) {
            callback(null, `Contenu du fichier ${filename}`);
        } else {
            callback(new Error('Format de fichier non supporté'));
        }
    }, 200);
}

function saveData(data: any, callback: ErrorFirstCallback<{ id: string; status: string }>): void {
    setTimeout(() => {
        if (data && Object.keys(data).length > 0) {
            callback(null, { id: 'data_123', status: 'saved' });
        } else {
            callback(new Error('Données vides'));
        }
    }, 150);
}

console.log("\n=== 2. Callbacks avec gestion d'erreurs ===");

readFile('document.txt', (error, content) => {
    if (error) {
        console.error('Erreur lecture:', error.message);
    } else {
        console.log('Fichier lu:', content);
    }
});

saveData({ name: 'test', value: 42 }, (error, result) => {
    if (error) {
        console.error('Erreur sauvegarde:', error.message);
    } else {
        console.log('Données sauvegardées:', result);
    }
});

// ============================================
// 3. CALLBACKS AVEC TYPES GÉNÉRIQUES
// ============================================

// Fonction générique avec callback
function mapAsync<T, U>(
    items: T[], 
    transform: (item: T, callback: (result: U) => void) => void,
    callback: (results: U[]) => void
): void {
    const results: U[] = [];
    let completed = 0;

    items.forEach((item, index) => {
        transform(item, (result) => {
            results[index] = result;
            completed++;
            
            if (completed === items.length) {
                callback(results);
            }
        });
    });
}

// Fonction de transformation asynchrone
function doubleAsync(num: number, callback: (result: number) => void): void {
    setTimeout(() => {
        callback(num * 2);
    }, Math.random() * 100);
}

console.log("\n=== 3. Callbacks génériques ===");

const numbers = [1, 2, 3, 4, 5];
mapAsync(numbers, doubleAsync, (results) => {
    console.log("Nombres doublés:", results);
});

// ============================================
// 4. CALLBACKS AVEC OPTIONS
// ============================================

interface RequestOptions {
    timeout?: number;
    retries?: number;
    onProgress?: (progress: number) => void;
    onSuccess?: (data: any) => void;
    onError?: (error: Error) => void;
}

function makeRequest(url: string, options: RequestOptions = {}): void {
    const { timeout = 1000, retries = 0, onProgress, onSuccess, onError } = options;
    
    console.log(`Requête vers ${url}...`);
    
    // Simulation de progression
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 20;
        onProgress?.(progress);
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            
            // Simulation succès/échec
            setTimeout(() => {
                if (url.includes('valid')) {
                    onSuccess?.({ data: 'Données reçues', url });
                } else {
                    onError?.(new Error('URL invalide'));
                }
            }, 100);
        }
    }, 50);
}

console.log("\n=== 4. Callbacks avec options ===");

makeRequest('https://api.valid.com/data', {
    timeout: 2000,
    onProgress: (progress) => {
        console.log(`Progression: ${progress}%`);
    },
    onSuccess: (data) => {
        console.log('Succès:', data);
    },
    onError: (error) => {
        console.error('Erreur:', error.message);
    }
});

// ============================================
// 5. COMPARAISON CALLBACKS VS PROMISES
// ============================================

// Version callback
function fetchDataCallback(id: number, callback: ErrorFirstCallback<string>): void {
    setTimeout(() => {
        if (id > 0) {
            callback(null, `Données pour ID ${id}`);
        } else {
            callback(new Error('ID invalide'));
        }
    }, 100);
}

// Version Promise
function fetchDataPromise(id: number): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0) {
                resolve(`Données pour ID ${id}`);
            } else {
                reject(new Error('ID invalide'));
            }
        }, 100);
    });
}

console.log("\n=== 5. Callbacks vs Promises ===");

// Utilisation callback
fetchDataCallback(42, (error, data) => {
    if (error) {
        console.error('Callback - Erreur:', error.message);
    } else {
        console.log('Callback - Données:', data);
    }
});

// Utilisation Promise
fetchDataPromise(42)
    .then(data => console.log('Promise - Données:', data))
    .catch(error => console.error('Promise - Erreur:', error.message));

console.log("\n🎉 Exemples paramètres callback terminés!");

