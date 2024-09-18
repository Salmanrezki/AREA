#!/bin/bash

echo "Test Security: Running security checks..."

# Créer un projet Express avec un exemple simple
npm init -y
npm install express helmet --silent

cat > server.js <<EOL
const express = require('express');
const helmet = require('helmet');
const app = express();
const port = 3000;

app.use(helmet());

app.get('/', (req, res) => {
  res.send('Hello, world! Security headers are enabled.');
});

app.listen(port, () => {
  console.log(\`Server running on port \${port}\`);
});
EOL

# Lancer l'application en arrière-plan
node server.js &

# Attendre que le serveur démarre
sleep 3

# Test de la sécurité avec npm audit pour vérifier les vulnérabilités dans les dépendances
echo "Running npm audit to check for vulnerabilities..."
npm audit --audit-level=moderate

# Sécuriser l'application avec Helmet pour ajouter des en-têtes HTTP de sécurité
echo "Testing security headers..."
curl -I http://localhost:3000/

# Arrêter le serveur
kill %1

echo "Security test completed."

