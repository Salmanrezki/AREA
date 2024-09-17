const express = require('express');
const app = express();
const port = 3000;

// Middleware pour JSON
app.use(express.json());

// Route de test
app.get('/api/hello', (req, res) => {
  res.send('Hello, world!');
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
