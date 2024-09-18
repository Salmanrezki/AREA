#!/bin/bash

echo "Test Installation: Checking npm install and application start..."

# Mesurer le temps d'installation des dépendances
START_TIME=$(date +%s)
npm install
END_TIME=$(date +%s)
INSTALL_TIME=$((END_TIME - START_TIME))
echo "Installation took $INSTALL_TIME seconds."

# Vérifier que l'application démarre correctement
npm start &

# Attendre que l'application démarre
sleep 10

# Vérifier la disponibilité de l'application
curl --silent --fail http://localhost:3000/api/hello || { echo "Application did not start correctly"; exit 1; }

# Arrêter l'application
kill %1

echo "Installation test completed."

