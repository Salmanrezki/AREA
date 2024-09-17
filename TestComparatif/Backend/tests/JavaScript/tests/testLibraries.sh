#!/bin/bash

echo "Test Libraries: Checking for specific libraries and their versions..."

# Vérifier les versions des bibliothèques importantes
check_library_version() {
  LIBRARY_NAME=$1
  EXPECTED_VERSION=$2
  INSTALLED_VERSION=$(npm list $LIBRARY_NAME | grep $LIBRARY_NAME | awk '{print $2}')
  
  if [[ $INSTALLED_VERSION == *$EXPECTED_VERSION* ]]; then
    echo "$LIBRARY_NAME version $EXPECTED_VERSION is installed."
  else
    echo "$LIBRARY_NAME version $EXPECTED_VERSION is not installed (found $INSTALLED_VERSION)."
    exit 1
  fi
}

# Exemple pour vérifier `express`
check_library_version "express" "^4.17.1"

# Ajouter d'autres vérifications pour des bibliothèques spécifiques si nécessaire

echo "Library test completed."

