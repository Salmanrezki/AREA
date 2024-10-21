const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 8888;

let webhookUrl = '';  // Pour stocker l'URL du webhook après la connexion

// Middleware pour traiter les données en JSON
app.use(express.json());

// Route pour "se connecter" et définir l'URL du webhook
app.post('/connect', (req, res) => {
    const { webhooks } = req.body;

    // Validation : vérifier que le webhook est fourni
    if (!webhooks) {
        return res.status(400).send('Webhook URL is required');
    }

    webhookUrl = webhooks;  // Stocke l'URL du webhook
    res.status(200).send(`Connected to Discord webhook: ${webhooks}`);
});

// Route pour envoyer un message à Discord via le webhook connecté
app.post('/sendmessage', (req, res) => {
    const { message } = req.body;

    // Vérification : Si l'URL du webhook n'est pas encore définie
    if (!webhookUrl) {
        return res.status(400).send('No webhook URL set. Please connect first.');
    }

    // Vérification : Si le message n'est pas fourni
    if (!message) {
        return res.status(400).send('Message is required');
    }

    // Préparer les données pour l'envoi à Discord
    const data = {
        content: message,
        username: "WebhookBot"
    };

    // Envoyer le message via le webhook Discord
    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
    .then(response => {
        if (response.ok) {
            res.status(200).send('Message sent successfully!');
        } else {
            res.status(500).send('Failed to send message to Discord.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        res.status(500).send('Error sending message');
    });
});

// Démarrer le serveur sur le port spécifié
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
