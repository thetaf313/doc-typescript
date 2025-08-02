#!/bin/bash

# Script simple pour initialiser tous les projets TypeScript
# Usage: ./init-all-projects.sh

echo "🚀 Initialisation de tous les projets TypeScript"

# Aller dans partie01
cd partie01

# Pour chaque dossier contenant setup-project.sh
for script in $(find . -name "setup-project.sh"); do
    # Aller dans le dossier du script
    project_dir=$(dirname "$script")
    project_name=$(basename "$project_dir")
    
    echo ""
    echo "📁 Projet: $project_name"
    
    cd "$project_dir"
    
    # Vérifier si déjà initialisé
    if [ -f "package.json" ]; then
        echo "   ✅ Déjà initialisé"
    else
        echo "   🛠️  Initialisation..."
        chmod +x setup-project.sh
        ./setup-project.sh
    fi
    
    # Retourner au dossier partie01
    cd - > /dev/null
done

echo ""
echo "🎉 Terminé !"
echo "� Pour tester un projet: cd partie01/nom-du-projet && npm run dev"
