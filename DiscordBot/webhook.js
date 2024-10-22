import express from 'express';
import fetch from 'node-fetch';

// Initialisation de l'application Express
const app = express();
const PORT = 8888;

let webhookUrl;

// Middleware pour traiter les données en JSON
app.use(express.json());

// Route pour "se connecter" et définir l'URL du webhook
app.post('/connect', (req, res) => {
    webhookUrl = req.body.webhooks;
    
    // Validation : vérifier que le webhook est fourni
    if (!webhookUrl) {
        webhookUrl = "";
        return res.status(400).send('Webhook URL is required');
    }
    console.log('Connected to Discord webhook:', webhookUrl);
    res.status(200).send('Connected to Discord webhook');
});

// Route pour envoyer un message supplémentaire à Discord via le webhook connecté
app.post('/sendmessage', (req, res) => {
    const message = req.body.message;

    // Vérification : Si l'URL du webhook n'est pas encore définie
    if (!webhookUrl) {
        return res.status(400).send('No webhook URL set. Please connect first.');
    }

    // Vérification : Si le message n'est pas fourni
    if (!message) {
        return res.status(400).send('Message is required');
    }
    console.log('Sending message to Discord:', message);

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

// Nouvelle route pour envoyer un message embed à Discord
app.post('/sendembed', (req, res) => {
    const { title, description, color } = req.body;

    // Vérification : Si l'URL du webhook n'est pas encore définie
    if (!webhookUrl) {
        return res.status(400).send('No webhook URL set. Please connect first.');
    }

    // Vérification : Si les données embed sont fournies
    if (!title || !description || !color) {
        return res.status(400).send('Title, description, and color are required for embed.');
    }

    console.log('Sending embed message to Discord:', { title, description, color });

    // Préparer les données pour l'embed à envoyer à Discord
    const embedData = {
        embeds: [{
            title: title,
            description: description,
            color: parseInt(color.replace('#', ''), 16), // Convertir la couleur hex en entier
        }],
        username: "EmbedBot"
    };

    // Envoyer l'embed via le webhook Discord
    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(embedData),
    })
    .then(response => {
        if (response.ok) {
            res.status(200).send('Embed message sent successfully!');
        } else {
            res.status(500).send('Failed to send embed message to Discord.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        res.status(500).send('Error sending embed message');
    });
});

// Démarrer le serveur sur le port spécifié
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


/*
import fetch from 'node-fetch';

const webhookUrl = 'https://discord.com/api/webhooks/1296025229818069022/HsLHKfJEFrti6EeeV6H6f22lS1ETqgcla15MzKOmkivoo-zRXXs95U4h_6qgS_k6Bcg4';

const data = {
    content: "Hello, this is a message sent from Node.js!",
    username: "WebhookBot"
};

fetch(webhookUrl, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
})
    .then(response => {
        if (response.ok) {
            console.log('Message sent successfully!');
        } else {
            console.error('Failed to send message:', response.statusText);
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });*/

