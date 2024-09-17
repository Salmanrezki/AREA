#!/bin/bash

echo "Test Security: Checking for vulnerabilities in dependencies..."

# Exécuter `npm audit` pour détecter les vulnérabilités
npm audit --audit-level=high

# Vérifier le résultat
if [ $? -ne 0 ]; then
  echo "Security vulnerabilities found!"
  exit 1
fi

echo "No critical security vulnerabilities found."

