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
    });
