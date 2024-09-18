#!/bin/bash

echo "Test Database: Checking connection to MongoDB..."

# Installer mongoose pour MongoDB
npm install mongoose --silent

# Tester la connexion MongoDB
cat > dbTest.js <<EOL
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/test', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Connection failed', err);
    process.exit(1);
  });
EOL

# Exécuter le test
node dbTest.js

