#!/bin/bash

echo "Test Install: Measuring installation time and checking complexity..."

# Enregistre l'heure de début
START_TIME=$(date +%s)

# Vérifie la version de Node.js pour s'assurer que Node.js est déjà installé
if node -v; then
  echo "Node.js is already installed. Skipping installation."
else
  echo "Installing Node.js and NPM..."
  time apt-get update && apt-get install -y nodejs npm
fi

# Calculer le temps écoulé pour l'installation
END_TIME=$(date +%s)
INSTALL_TIME=$((END_TIME - START_TIME))

echo "Installation time: $INSTALL_TIME seconds."

# Pour la simplicité d'installation, tu peux ajouter des commentaires manuels
echo "Note: Installation complexity will be measured manually."

