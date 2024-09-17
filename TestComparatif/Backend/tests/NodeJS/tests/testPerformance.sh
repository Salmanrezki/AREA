#!/bin/bash

echo "Test Performance: Creating basic Express server..."

# Créer un serveur Express basique
npm init -y
npm install express --silent

cat > server.js <<EOL
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(\`Server running on port \${port}\`);
});
EOL

# Lancer le serveur en arrière-plan
node server.js &

# Attendre que le serveur démarre
sleep 3

# Effectuer des tests de performance avec ApacheBench (ab)
echo "Testing with ApacheBench..."
ab -n 1000 -c 100 http://localhost:3000/

# Arrêter le serveur Node.js
kill %1

