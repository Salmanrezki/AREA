#!/bin/bash

echo "Test Development: Checking code reload and development process..."

# Installer les dépendances nécessaires pour le développement
npm install --save-dev nodemon

# Créer un fichier de configuration pour nodemon
cat > nodemon.json <<EOL
{
  "watch": ["src"],
  "ext": "js",
  "exec": "node src/index.js"
}
EOL

# Démarrer l'application en utilisant nodemon
npm run dev &

# Attendre que l'application démarre
sleep 10

# Vérifier que l'application fonctionne
curl --silent --fail http://localhost:3000/api/hello || { echo "Application did not start correctly"; exit 1; }

# Modifier le fichier source pour tester le rechargement
echo "console.log('Reloaded');" >> src/index.js

# Attendre que nodemon recharge l'application
sleep 10

# Vérifier que le changement est reflété
curl --silent --fail http://localhost:3000/api/hello || { echo "Application did not reload correctly"; exit 1; }

# Arrêter l'application
kill %1

echo "Development test completed."

