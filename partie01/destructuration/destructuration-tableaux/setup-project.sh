#!/bin/bash

# Script d'automatisation pour créer un projet TypeScript
# Usage: ./setup-project.sh [nom-du-dossier]

PROJECT_DIR=${1:-$(basename $(pwd))}

echo "🚀 Configuration du projet TypeScript: $PROJECT_DIR"

# Vérifier si package.json existe déjà
if [ -f "package.json" ]; then
    echo "⚠️  Le projet existe déjà. Voulez-vous continuer ? (y/N)"
    read -r response
    if [[ ! "$response" =~ ^[Yy]$ ]]; then
        echo "❌ Arrêt du script"
        exit 1
    fi
fi

# 1. Initialiser le projet npm
echo "📦 Initialisation npm..."
npm init -y

# 2. Installer les dépendances TypeScript
echo "⬇️  Installation des dépendances TypeScript..."
npm install --save-dev typescript ts-node nodemon @types/node

# 3. Créer le dossier src s'il n'existe pas
if [ ! -d "src" ]; then
    echo "📁 Création du dossier src..."
    mkdir src
fi

# 4. Créer index.ts s'il n'existe pas
if [ ! -f "src/index.ts" ]; then
    echo "📝 Création de src/index.ts..."
    cat > src/index.ts << 'EOF'
/**
 * Exemple TypeScript pour le projet: PROJECT_NAME
 * 
 * Pour exécuter:
 * npm run dev    # Mode développement avec rechargement automatique
 * npm start      # Exécution simple
 * npm run build  # Compilation
 */

console.log("🎯 Démarrage du projet TypeScript");

// Votre code TypeScript ici...

EOF
    # Remplacer PROJECT_NAME par le nom du projet
    sed -i "s/PROJECT_NAME/$PROJECT_DIR/g" src/index.ts
fi

# 5. Créer tsconfig.json
echo "⚙️  Configuration TypeScript..."
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2016",
    "module": "commonjs",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "removeComments": false,
    "noEmitOnError": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF

# 6. Mettre à jour package.json avec les scripts
echo "🔧 Configuration des scripts npm..."
npm pkg set scripts.start="ts-node src/index.ts"
npm pkg set scripts.dev="nodemon --watch 'src/**/*.ts' --exec 'ts-node src/index.ts'"
npm pkg set scripts.build="tsc"
npm pkg set scripts.clean="rm -rf dist"

# 7. Créer .gitignore
if [ ! -f ".gitignore" ]; then
    echo "🙈 Création de .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/

# Build output
dist/

# Logs
*.log
npm-debug.log*

# Environment variables
.env
.env.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
EOF
fi

echo "✅ Projet TypeScript configuré avec succès!"
echo ""
echo "🎯 Commandes disponibles:"
echo "  npm run dev    - Mode développement avec rechargement automatique"
echo "  npm start      - Exécution simple"
echo "  npm run build  - Compilation TypeScript"
echo "  npm run clean  - Nettoyer le dossier dist"
echo ""
echo "📝 Éditez src/index.ts pour commencer à coder!"
