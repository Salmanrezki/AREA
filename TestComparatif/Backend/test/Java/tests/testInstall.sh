#!/bin/bash

echo "Test Install: Measuring installation time and checking complexity..."

# Enregistre l'heure de début
START_TIME=$(date +%s)

# Vérifier si Java est déjà installé
if java -version; then
  echo "Java is already installed."
else
  echo "Java is not installed, installing OpenJDK..."
  apt-get update && apt-get install -y openjdk-17-jdk
fi

# Calculer le temps écoulé pour l'installation
END_TIME=$(date +%s)
INSTALL_TIME=$((END_TIME - START_TIME))

echo "Installation time: $INSTALL_TIME seconds."

# Pour la simplicité d'installation, ajouter un commentaire manuel
echo "Note: Installation complexity will be measured manually."

