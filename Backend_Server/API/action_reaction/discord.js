/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** discord
*/

const { getDiscordTokenUserEmail } = require('../../DB/script/queriesfonction');

/**
 * Envoie un message texte à un canal Discord via un webhook.
 *
 * @param {string} user_email - L'email de l'utilisateur utilisé pour récupérer le webhook Discord.
 * @param {string} message - Le contenu du message à envoyer.
 * @returns {Promise<void>} - Ne retourne rien si le message est envoyé correctement.
 * @throws {Error} - En cas d'erreur durant l'envoi du message.
 *
 * Cette fonction envoie un message texte simple au webhook Discord associé à l'email de l'utilisateur.
 * Elle utilise la fonction `getDiscordTokenUserEmail` pour récupérer le lien du webhook à partir de l'email de l'utilisateur,
 * et publie ensuite un message à ce webhook si le lien est valide.
 */
async function sendmessage (user_email, message) {
    const action = { UserEmail: user_email};
    const res = await getDiscordTokenUserEmail(action);
    const webhookUrl = res[0].webhook;

    if (!webhookUrl) return;
    if (!message) return;
    const data = {
        content: message,
        username: "WebhookBot"
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
    .catch(error => {
        console.error('Error:', error);
    });
}

/**
 * Envoie un message de type "embed" (intégré) à un canal Discord via un webhook.
 *
 * @param {string} user_email - L'email de l'utilisateur utilisé pour récupérer le webhook Discord.
 * @param {string} title - Le titre de l'embed.
 * @param {string} message - Le contenu du message de l'embed.
 * @returns {Promise<void>} - Ne retourne rien si le message est envoyé correctement.
 * @throws {Error} - En cas d'erreur durant l'envoi de l'embed.
 *
 * Cette fonction envoie un message intégré au format "embed" avec un titre, une description et une couleur prédéfinie (#009688).
 * Elle utilise la fonction `getDiscordTokenUserEmail` pour récupérer le lien du webhook à partir de l'email de l'utilisateur,
 * et publie ensuite l'embed à ce webhook si le lien est valide.
 */
async function sendembed (user_email, title, message) {
    const color = '#009688';
    const action = { UserEmail: user_email };
    const res = await getDiscordTokenUserEmail(action);
    const webhookUrl = res[0].webhook;

    if (!webhookUrl) return;
    if (!title || !message || !color) return;
    const embedData = {
        embeds: [{
            title: title,
            description: message,
            color: parseInt(color.replace('#', ''), 16),
        }],
        username: "EmbedBot"
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(embedData),
    })
    .catch(error => {
        console.error('Error:', error);
    });
}

module.exports = {
    sendmessage,
    sendembed
};
