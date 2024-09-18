#!/bin/bash

echo "Test Scalability: Testing application scalability..."

# Démarrer plusieurs instances de l'application
NUM_INSTANCES=3
for i in $(seq 1 $NUM_INSTANCES); do
  mvn spring-boot:run &
  PIDS[$i]=$!
done

# Attendre que toutes les instances démarrent
sleep 10

# Effectuer des requêtes simultanées pour tester la scalabilité
echo "Running scalability test..."
ab -n 5000 -c 50 http://localhost:8080/api/hello/

# Arrêter toutes les instances
for PID in ${PIDS[@]}; do
  kill $PID
done

echo "Scalability test completed."

