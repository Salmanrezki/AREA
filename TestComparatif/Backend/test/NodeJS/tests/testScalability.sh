#!/bin/bash

echo "Test Scalability: Simulating high traffic..."

# Reprendre le serveur Express
node server.js &

# Attendre que le serveur démarre
sleep 3

# Tester la scalabilité avec ApacheBench
ab -n 10000 -c 500 http://localhost:3000/

# Arrêter le serveur Node.js
kill %1
