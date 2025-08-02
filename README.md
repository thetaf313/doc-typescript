# Documentation TypeScript - Exemples pratiques

## 📖 Vue d'ensemble

Cette documentation TypeScript est organisée en **5 parties**, chaque partie contenant des **projets d'exemples** indépendants.

## 🗂️ Structure

```
doc-typescript/
├── partie01/           # Concepts de base
├── partie02/           # Types avancés
├── partie03/           # Interfaces et classes
├── partie04/           # Fonctions et génériques
└── partie05/           # Méthodes de tableaux
```

## 🚀 Démarrage rapide

### Option 1: Initialiser tous les projets

```bash
./init-all-projects.sh
```

### Option 2: Initialiser un projet spécifique

```bash
cd partie01/type-variables
./setup-project.sh
npm run dev
```

## 📁 Chaque projet contient

- `setup-project.sh` - Script d'initialisation
- `src/index.ts` - Code d'exemple
- `package.json` - Configuration npm
- `tsconfig.json` - Configuration TypeScript

## 🎯 Commandes disponibles

Dans chaque projet :

```bash
npm run dev    # Mode développement avec rechargement automatique
npm start      # Exécution simple
npm run build  # Compilation TypeScript
npm run clean  # Nettoyer le dossier dist
```

## ✨ Avantages de cette méthode

- ✅ **Isolation complète** : Chaque concept dans son propre projet
- ✅ **Exemples exécutables** : Testez immédiatement le code
- ✅ **Setup automatisé** : Un script pour tout configurer
- ✅ **Structure cohérente** : Même organisation partout
- ✅ **Apprentissage progressif** : Un concept à la fois
