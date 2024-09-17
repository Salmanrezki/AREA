#!/bin/bash

echo "Test Performance: Measuring response times using Apache Bench..."

# Assurer que l'application est lancée
npm start &

# Attendre que l'application démarre
sleep 10

# Utiliser Apache Bench pour tester les performances
echo "Running performance test..."
ab -n 1000 -c 10 http://localhost:3000/api/hello/

# Arrêter l'application
kill %1

