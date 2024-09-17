#!/bin/bash

echo "Test Libraries: Checking availability and installation of popular libraries..."

# Initialiser un projet Node.js
npm init -y

# Liste des bibliothèques populaires à installer
libraries=("express" "lodash" "jsonwebtoken" "mongoose" "socket.io")

# Boucle pour installer chaque bibliothèque et vérifier l'installation
for lib in "${libraries[@]}"; do
  echo "Installing $lib..."
  if npm install $lib --silent; then
    echo "$lib installed successfully."
  else
    echo "Failed to install $lib."
    exit 1
  fi
done

echo "All libraries installed successfully."

