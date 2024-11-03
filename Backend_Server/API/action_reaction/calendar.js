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
 * Récupère les événements mis à jour d'un calendrier Google spécifié depuis une heure de dernière vérification donnée.
 *
 * @async
 * @function getUpdatedEvents
 * @param {Object} calendar - L'instance du client API Google Calendar utilisée pour accéder aux événements du calendrier.
 * @param {string} [calendarId='primary'] - L'ID du calendrier à partir duquel récupérer les événements. Par défaut, il s'agit du calendrier principal.
 * @param {string} lastCheckTime - L'horodatage indiquant la dernière fois que les événements ont été vérifiés, au format ISO.
 *
 * @returns {Promise<Array>} Une promesse qui se résout en un tableau d'événements mis à jour depuis l'heure de dernière vérification.
 */
async function getUpdatedEvents(calendar, calendarId = 'primary', lastCheckTime) {
    const response = await calendar.events.list({
        calendarId: calendarId,
        updatedMin: lastCheckTime,
        singleEvents: true,
        orderBy: 'updated',
    });
    const events = response.data.items;
    return events.filter(event => new Date(event.updated) >= new Date(lastCheckTime));
}

/**
 * Récupère les événements supprimés d'un calendrier Google spécifié en utilisant un token de synchronisation.
 *
 * @async
 * @function getDeletedEvents
 * @param {Object} calendar - L'instance du client API Google Calendar utilisée pour accéder aux événements du calendrier.
 * @param {string} syncToken - Le token de synchronisation utilisé pour détecter les suppressions d'événements.
 *
 * @returns {Promise<Object>} Une promesse qui se résout en un objet contenant les événements supprimés et le prochain token de synchronisation.
 */
async function getDeletedEvents(calendar, calendarId = 'primary', syncToken) {
    try {
        const response = await calendar.events.list({
            calendarId: calendarId,
            syncToken: syncToken,
        });
        const deletedEvents = response.data.items.filter(event => event.status === 'cancelled');
        return { deletedEvents, nextSyncToken: response.data.nextSyncToken };
    } catch (error) {
        if (error.code === 410) {
            // Sync token expiré, il faut refaire une synchronisation complète
            console.log('Sync token expiré. Re-synchronisation complète...');
            const initialResponse = await calendar.events.list({
                calendarId: calendarId,
                singleEvents: true,
                orderBy: 'startTime',
            });
            return { deletedEvents: [], nextSyncToken: initialResponse.data.nextSyncToken };
        } else {
            throw error;
        }
    }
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

/**
 * Vérifie les événements mis à jour dans le calendrier Google de l'utilisateur.
 *
 * @async
 * @function checkUpdatedEvent
 * @param {string} email - L'adresse email de l'utilisateur pour lequel vérifier les événements mis à jour du calendrier.
 *
 * @returns {Promise<boolean>} Une promesse qui se résout à true si des événements mis à jour sont trouvés ; sinon, elle se résout à false.
 */
async function checkUpdatedEvent(email) {
    console.log('Checking updated events');
    const user = { user_email: email };
    const token = await getGoogleToken(user);
    if (!token || token.error) return false;

    let lastCheckTime = new Date().toISOString();
    const client_id = token[0].client_id;
    const client_secret = token[0].client_secret;
    const redirect_uris = token[0].redirect_uris;
    const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris);
    auth.setCredentials(token[0]);
    const calendar = google.calendar({ version: 'v3', auth });

    // Vérification des événements mis à jour
    const updatedEvents = await getUpdatedEvents(calendar, 'primary', lastCheckTime);
    if (updatedEvents.length) {
        updatedEvents.forEach(event => {
            console.log(`Événement modifié détecté : ${event.summary}`);
        });
        return true;
    }
    return false;
}

/**
 * Vérifie les événements supprimés dans le calendrier Google de l'utilisateur.
 *
 * @async
 * @function checkDeletedEvent
 * @param {string} email - L'adresse email de l'utilisateur pour lequel vérifier les événements supprimés du calendrier.
 *
 * @returns {Promise<boolean>} Une promesse qui se résout à true si des événements supprimés sont trouvés ; sinon, elle se résout à false.
 */
async function checkDeletedEvent(email) {
    console.log('Checking deleted events');
    const user = { user_email: email };
    const token = await getGoogleToken(user);
    if (!token || token.error) return false;

    const client_id = token[0].client_id;
    const client_secret = token[0].client_secret;
    const redirect_uris = token[0].redirect_uris;
    const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris);
    auth.setCredentials(token[0]);
    const calendar = google.calendar({ version: 'v3', auth });

    // Vérification des événements supprimés avec le syncToken
    let syncToken = token[0].sync_token; // Supposez que le token de synchronisation est stocké dans votre base de données
    if (!syncToken) {
        console.log('Aucun syncToken disponible. Synchronisation complète requise.');
        const initialResponse = await calendar.events.list({
            calendarId: 'primary',
            singleEvents: true,
            orderBy: 'startTime',
        });
        syncToken = initialResponse.data.nextSyncToken;
    }

    const { deletedEvents, nextSyncToken } = await getDeletedEvents(calendar, 'primary', syncToken);
    if (deletedEvents.length) {
        deletedEvents.forEach(event => {
            console.log(`Événement supprimé détecté : ${event.id}`);
        });
        return true;
    }
    return false;
}

module.exports = {
    checkNewEvent,
    checkUpdatedEvent,
    checkDeletedEvent,
};
