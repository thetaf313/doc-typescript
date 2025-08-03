# Documentation TypeScript - Exemples pratiques

## 📖 Vue d'ensemble

Cette documentation TypeScript complète contient **81 projets d'exemples** organisés en **5 parties** thématiques. Chaque projet illustre un concept spécifique avec des exemples simples et exécutables.

## 🗂️ Structure de la documentation

```
doc-typescript/
├── partie01/           # Concepts de base TypeScript (15 projets)
│   ├── type-variables/
│   ├── destructuration/
│   ├── decorateurs/
│   └── ...
├── partie02/           # Types et fonctions intermédiaires (17 projets)
│   ├── array/
│   ├── enum/
│   ├── type-union/
│   └── ...
├── partie03/           # POO avancée et interfaces (19 projets)
│   ├── interface-et-classe-concrete/
│   ├── heritage-entre-interfaces/
│   ├── classe-generique/
│   └── ...
├── partie04/           # Types experts et génériques (15 projets)
│   ├── arrow-function/
│   ├── intersection-types/
│   ├── fonction-generique/
│   └── ...
└── partie05/           # Méthodes de manipulation de tableaux (15 projets)
    ├── concat/
    ├── filter/
    ├── reduce/
    └── ...
```

## � Contenu des parties

### 🎯 Partie 01 - Concepts de base (15 projets)

- Variables et types primitifs
- Destructuration d'objets et tableaux
- Opérateurs (spread, nullish coalescing)
- Décorateurs de base
- Configuration TypeScript

### 🎯 Partie 02 - Types intermédiaires (17 projets)

- Types union et enum
- Fonctions avec/sans retour
- Types d'objets et tableaux
- Alias de types personnalisés
- Surcharge de méthodes

### 🎯 Partie 03 - POO avancée (19 projets)

- Interfaces et classes abstraites/concrètes
- Héritage et polymorphisme
- Génériques et contraintes
- Getters/setters et constructeurs
- Décorateurs avancés

### 🎯 Partie 04 - Types experts (15 projets)

- Arrow functions et readonly
- Types d'intersection
- Génériques avec keyof
- Test de types (typeof, instanceof, in)
- Types discriminés

### 🎯 Partie 05 - Méthodes de tableaux (15 projets)

- Méthodes de transformation (map, filter, reduce)
- Méthodes de recherche (find, indexOf, includes)
- Méthodes de modification (push, pop, splice)
- Méthodes de test (every, some)
- Méthodes d'agrégation (join, concat)

## 🚀 Utilisation

### Tester un projet existant

```bash
cd partie01/type-variables
npm start       # Exécution simple
npm run dev     # Mode développement avec rechargement
```

### Ajouter un nouveau projet

Pour créer un nouveau projet dans une partie :

```bash
cd partie01/mon-nouveau-projet
../setup-project.sh
# Ou depuis la racine :
./setup-project.sh partie01/mon-nouveau-projet
```

## 📁 Structure d'un projet

Chaque projet contient :

- `src/index.ts` - Code d'exemple avec documentation
- `package.json` - Configuration npm avec scripts
- `tsconfig.json` - Configuration TypeScript standardisée

## 🎯 Commandes disponibles

Dans chaque projet :

```bash
npm start      # Exécution avec ts-node
npm run dev    # Mode développement avec nodemon
npm run build  # Compilation TypeScript vers dist/
npm run clean  # Nettoyer le dossier de build
```

## ✨ Avantages de cette approche

- 🎯 **Apprentissage progressif** : Un concept par projet
- 🔧 **Exemples exécutables** : Testez immédiatement le code
- 📦 **Isolation complète** : Dépendances et config indépendantes
- 🔄 **Structure cohérente** : Même organisation partout
- 🚀 **Setup rapide** : Script d'automatisation inclus
- 📖 **Documentation intégrée** : Explications dans le code

## 👨‍💻 Auteur

**Moustapha Sayande** _(alias Twist Price)_ - Développeur FullStack passionné par TypeScript et la pédagogie du code

📧 **Contact :** [tapha.ednayas313@gmail.com](mailto:tapha.ednayas313@gmail.com)  
🐙 **GitHub :** [github.com/thetaf313](https://github.com/thetaf313)  
💼 **LinkedIn :** [linkedin.com/in/moustapha-sayande](https://linkedin.com/in/moustapha-sayande-254302365)

---

## 📄 Licence

Cette documentation est libre d'utilisation à des fins éducatives et pédagogiques.
