#!/bin/bash

echo "Test Security: Running security checks on Maven dependencies..."

# Installer OWASP Dependency Check
apt-get update && apt-get install -y wget unzip
wget https://github.com/jeremylong/DependencyCheck/releases/download/v7.2.1/dependency-check-7.2.1-release.zip
unzip dependency-check-7.2.1-release.zip -d /usr/src/app/dependency-check

# Exécuter une analyse de sécurité sur les dépendances Maven
./dependency-check/bin/dependency-check.sh --project JavaTest --scan /usr/src/app --format HTML

# Vérifier si l'analyse a détecté des vulnérabilités
if [ $? -eq 0 ]; then
  echo "No vulnerabilities found."
else
  echo "Security vulnerabilities detected."
  exit 1
fi

# Optionnel : ouvrir le rapport HTML (nécessiterait un accès depuis l'hôte)

