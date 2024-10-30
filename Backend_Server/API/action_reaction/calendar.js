/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour envoyer et vérifier les emails du composant Gmail
*/

const { google } = require('googleapis');
const { getGoogleToken } = require('../../DB/script/queriesfonction');

/**
 * Récupère les nouveaux événements d'un calendrier Google spécifié qui se produisent après une heure de dernière vérification donnée.
 *
 * @async
 * @function getNewEvents
 * @param {Object} calendar - L'instance du client API Google Calendar utilisée pour accéder aux événements du calendrier.
 * @param {string} [calendarId='primary'] - L'ID du calendrier à partir duquel récupérer les événements. Par défaut, il s'agit du calendrier principal.
 * @param {string} lastCheckTime - L'horodatage indiquant la dernière fois que les événements ont été vérifiés, au format ISO.
 *
 * @returns {Promise<Array>} Une promesse qui se résout en un tableau de nouveaux événements se produisant après l'heure de dernière vérification.
 */
async function getNewEvents(calendar, calendarId = 'primary', lastCheckTime) {
    const response = await calendar.events.list({
        calendarId: calendarId,
        timeMin: lastCheckTime,
        singleEvents: true,
        orderBy: 'startTime',
    });
    const events = response.data.items;
    return events.filter(event => new Date(event.start.dateTime || event.start.date) >= new Date(lastCheckTime));
}

/**
 * Vérifie les nouveaux événements dans le calendrier Google de l'utilisateur en vérifiant le token de l'utilisateur et en récupérant les événements.
 *
 * @async
 * @function checkNewEvent
 * @param {string} email - L'adresse email de l'utilisateur pour lequel vérifier les nouveaux événements du calendrier.
 *
 * @returns {Promise<boolean>} Une promesse qui se résout à true si de nouveaux événements sont trouvés ; sinon, elle se résout à false.
 */
async function checkNewEvent(email) {
    console.log('Checking new event');
    const user = { user_email: email };
    const token = await getGoogleToken(user);
    if (!token || token.error)
        return false;
    let lastCheckTime = new Date().toISOString();
    const client_id = token[0].client_id;
    const client_secret = token[0].client_secret;
    const redirect_uris = token[0].redirect_uris;
    const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris);
    auth.setCredentials(token[0]);
    const calendar = google.calendar({ version: 'v3', auth });
    const newEvents = await getNewEvents(calendar, 'primary', lastCheckTime);
    if (newEvents.length) {
        newEvents.forEach(event => {
        });
        return true;
    }
    return false;
}

module.exports = {
    checkNewEvent,
};