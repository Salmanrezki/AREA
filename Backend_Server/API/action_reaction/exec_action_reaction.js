/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour executer les actions et réactions
*/

const { getActionReactionForServer } = require('../../DB/script/queriesfonction');
const { getActionFromId } = require('../../DB/script/queriesfonction');
const { checkNewEmails } = require('./gmail');
const { sendMail } = require('./gmail');
const { add_artist_to_favorites } = require('./spotify');
const { add_track } = require('./spotify');
const { create_playlist } = require('./spotify');
const { add_track_in_playlist } = require('./spotify');
const { start_track } = require('./spotify');
const { checkCurrentlyPlaying } = require('./spotify');
const { sendmessage } = require('./discord');
const { sendembed } = require('./discord');
const { triggerAtSpecificTime } = require('./timer');
const { triggerEveryXMinutes } = require('./timer');
const { triggerAtSpecificDate } = require('./timer');
const { checkNewEvent } = require('./calendar');
const { checkUpdatedEvent } = require('./calendar');
const { checkDeletedEvent } = require('./calendar');

async function exec_action_Calendar(params, email, actionres) {
    if (actionres[0].action === 'checkNewEvent') {
        return checkNewEvent(email);
    }
    if (actionres[0].action === 'checkUpdatedEvent') {
        return checkUpdatedEvent(email);
    }
    if (actionres[0].action === 'checkDeletedEvent') {
        return checkDeletedEvent(email);
    }
    return false;
}

/**
 * Exécute une action liée à Timer.
 * @async
 * @function exec_action_Discord
 * @param {Array} params - Paramètres nécessaires pour l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @param {Array} actionres - Détails de l'action à exécuter.
 * @returns {Promise<Boolean|Object>} Retourne vrai si l'action réussit, ou false
 */
async function exec_action_Timer(params, email, actionres) {
    if (actionres[0].action === 'triggerAtSpecificTime') {
        const hour = params.hour;
        const minute = params.minute;
        return triggerAtSpecificTime(hour, minute);
    }
    if (actionres[0].action === 'triggerEveryXMinutes') {
        const intervalMinutes = params.intervalMinutes;
        return triggerEveryXMinutes(email, intervalMinutes);
    }
    if (actionres[0].action === 'triggerAtSpecificDate') {
        const year = params.year;
        const month = params.month;
        const day = params.day;
        const hour = params.hour;
        const minute = params.minute;
        const second = params.second;
        return triggerAtSpecificDate(year, month, day, hour, minute, second);
    }
    return false;
}

/**
 * Exécute une action liée à Discord.
 * @async
 * @function exec_action_Discord
 * @param {Array} params - Paramètres nécessaires pour l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @param {Array} actionres - Détails de l'action à exécuter.
 * @returns {Promise<Boolean|Object>} Retourne vrai si l'action réussit, ou false
 */
async function exec_action_Discord(params, email, actionres) {
    if (actionres[0].action === 'sendmessage') {
        const message = params.message;
        await sendmessage(email, message);
        return true;
    }
    if (actionres[0].action === 'sendembed') {
        const title = params.title;
        const message = params.message;
        await sendembed(email, title, message);
        return true;
    }
    return false;
}

/**
 * Exécute une action liée à Spotify.
 * @async
 * @function exec_action_Spotify
 * @param {Array} params - Paramètres nécessaires pour l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @param {Array} actionres - Détails de l'action à exécuter.
 * @returns {Promise<Boolean|Object>} Retourne vrai si l'action réussit,
 * ou le résultat de 'checkCurrentlyPlaying', ou faux si aucune action ne correspond.
 */
async function exec_action_Spotify(params, email, actionres) {
    if (actionres[0].action === 'add_artist') {
        const artist_name = params.artist_name;
        await add_artist_to_favorites(artist_name, email);
        return true;
    }
    if (actionres[0].action === 'add_track') {
        const track_name = params.track_name;
        await add_track(track_name, email);
        return true;
    }
    if (actionres[0].action === 'create_playlist') {
        const playlist_name = params.playlist_name;
        await create_playlist(playlist_name, email);
        return true;
    }
    if (actionres[0].action === 'add_track_in_playlist') {
        const playlist_name = params.playlist_name;
        const track_name = params.track_name;
        await add_track_in_playlist(playlist_name, track_name, email);
        return true;
    }
    if (actionres[0].action === 'start_track') {
        const track_name = params.track_name;
        await start_track(track_name, email);
        return true;
    }
    if (actionres[0].action === 'checkCurrentlyPlaying') {
        const res = await checkCurrentlyPlaying(email);
        return res;
    }
    return false;
}

/**
 * Exécute une action liée à Gmail.
 * @async
 * @function exec_action_Gmail
 * @param {Array} params - Paramètres nécessaires pour l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @param {Array} actionres - Détails de l'action à exécuter.
 * @returns {Promise<Boolean|Object>} Retourne vrai si 'sendMail' réussit,
 * ou le résultat de 'checkNewEmails', ou faux si aucune action ne correspond.
 */
async function exec_action_Gmail(params, email, actionres) {
    if (actionres[0].action === 'checkNewEmails') {
        const res = await checkNewEmails(email);
        return res;
    }
    if (actionres[0].action === 'sendMail') {
        const to = params.to;
        const subject = params.subject;
        const body = params.body;
        await sendMail(email, to, subject, body);
        return true;
    }
    return false;
}

/**
 * Exécute l'action spécifiée selon les paramètres fournis.
 * @async
 * @function exec_action
 * @param {String} actionId - L'identifiant unique de l'action.
 * @param {String} component - Le composant associé à l'action (Spotify ou Gmail).
 * @param {Array} params - Paramètres nécessaires pour l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @returns {Promise<Boolean|Object>} Retourne vrai si l'action réussit,
 * ou le résultat de l'action, ou faux si aucune action ne correspond.
 */
async function exec_action(actionId, component, params, email) {
    // Vérifier si les paramètres sont au format JSON
    if (typeof params === 'string') {
        try {
            params = JSON.parse(params);
        } catch (e) {
            console.error("Erreur de parsing JSON pour params :", e);
            return false;
        }
    }
    const action = { id: component };
    const actionres = await getActionFromId(action);
    if (!actionres) return false;

    // Vérifier si l'action est une action Spotify
    const spotifyActions = ['add_artist', 'add_track', 'create_playlist', 'add_track_in_playlist', 'start_track', 'checkCurrentlyPlaying'];
    if (spotifyActions.includes(actionres[0].action)) {
        return await exec_action_Spotify(params, email, actionres);
    }

    // Vérifier si l'action est une action Gmail
    const gmailActions = ['checkNewEmails', 'sendMail'];
    if (gmailActions.includes(actionres[0].action)) {
        return await exec_action_Gmail(params, email, actionres);
    }

    // Vérifier si l'action est une action Discord
    const discordActions = ['sendmessage','sendembed'];
    if (discordActions.includes(actionres[0].action)) {
        return await exec_action_Discord(params, email, actionres);
    }

    // Vérifier si l'action est une action Timer
    const timerActions = ['triggerAtSpecificTime', 'triggerEveryXMinutes', 'triggerAtSpecificDate'];
    if (timerActions.includes(actionres[0].action)) {
        return await exec_action_Timer(params, email, actionres);
    }


    const calendarActions = ['checkNewEvent', 'checkUpdatedEvent', 'checkDeletedEvent'];
    if (calendarActions.includes(actionres[0].action)) {
        return await exec_action_Calendar(params, email, actionres);
    }
    exec_action_Calendar
    return false;
}

/**
 * Exécute les actions et réactions basées sur les liens et affectations.
 * @async
 * @function execlink
 * @param {Object} link - Liens entre les actions et réactions.
 * @param {Object} actionAssignment - Actions et réactions à exécuter.
 * @param {String} email - L'email de l'utilisateur.
 * @returns {Promise<void>} Ne retourne rien.
 */
async function execlink(link, actionAssignment, email) {
    function findAssignmentDetails(actionId) {
        return actionAssignment.find(assignment => assignment.action_id === actionId);
    }
    for (let action in link) {
        let actionDetails = findAssignmentDetails(action);
        if (actionDetails) {
            const { component: actionComponent, params: actionParams } = actionDetails;
            const actionExecuted = await exec_action(action, actionComponent, actionParams, email);
            if (actionExecuted) {
                let reactions = link[action];
                for (let reaction of reactions) {
                    let reactionDetails = findAssignmentDetails(reaction);
                    if (reactionDetails) {
                        const { component: reactionComponent, params: reactionParams } = reactionDetails;
                        await exec_action(reaction, reactionComponent, reactionParams, email);
                    }
                }
            }
        }
    }
}

/**
 * Exécute les actions et réactions à partir de la base de données.
 * @async
 * @function makeActionReaction
 * @returns {Promise<void>} Ne retourne rien.
 */
async function makeActionReaction() {
    const actionReaction = await getActionReactionForServer();
    if (!actionReaction)
        return;
    for (let i = 0; i < actionReaction.length; i++) {
        if (actionReaction[i].enable === 0)
            continue;
        if (!actionReaction[i].links || !actionReaction[i].assignments || !actionReaction[i].user_mail)
            continue;
        await execlink(JSON.parse(actionReaction[i].links), JSON.parse(actionReaction[i].assignments), actionReaction[i].user_mail);
    }
}

module.exports = { makeActionReaction };
