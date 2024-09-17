#!/bin/bash

echo "Test Development: Setting up a basic API..."

# Initialiser un projet Node.js
npm init -y

# Installer Express pour une API rapide
npm install express --silent

# Créer un serveur Express simple avec une API REST
cat > server.js <<EOL
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [{ id: 1, name: 'John Doe' }];

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.post('/api/users', (req, res) => {
  const user = req.body;
  users.push(user);
  res.status(201).json(user);
});

app.listen(port, () => {
  console.log(\`API running on port \${port}\`);
});
EOL

# Lancer le serveur en arrière-plan
node server.js &

# Attendre que le serveur démarre
sleep 3

# Tester l'API pour s'assurer que tout fonctionne correctement
echo "Testing the API..."
curl -X GET http://localhost:3000/api/users
curl -X POST -H "Content-Type: application/json" -d '{"id": 2, "name": "Jane Doe"}' http://localhost:3000/api/users

# Afficher les utilisateurs après l'ajout
curl -X GET http://localhost:3000/api/users

# Arrêter le serveur
kill %1

echo "Development test completed."

