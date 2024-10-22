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

/**
 * Exécute une action.
 * @async
 * @function exec_action
 * @param {String} actionId - L'ID de l'action.
 * @param {String} component - Le composant de l'action.
 * @param {Array} params - Les paramètres de l'action.
 * @param {String} email - L'email de l'utilisateur.
 * @returns {Promise<Boolean>} Renvoie true si l'action a été exécutée, sinon false.
 * @example
 * // Exécute une action
 * await exec_action(actionId, component, params, email);
 */
async function exec_action(actionId, component, params, email) {
    const action = { id: component };
    const actionres = await getActionFromId(action);
    if (!actionres)
        return false;
    if (actionres[0].action === 'checkNewEmails') {
        const res = await checkNewEmails(email);
        return res;
    }
    if (actionres[0].action === 'sendMail') {
        const to = params.find(p => p.to)?.to;
        const subject = params.find(p => p.subject)?.subject;
        const body = params.find(p => p.body)?.body;
        await sendMail(email, to, subject, body);
        return true;
    }
    if (actionres[0].action === 'add_artist') {
        const artist_name = params.find(p => p.artist_name)?.artist_name;
        await add_artist_to_favorites(artist_name, email);
        return true;
    }
    if (actionres[0].action === 'add_track') {
        const track_name = params.find(p => p.track_name)?.track_name;
        await add_track(track_name, email);
        return true;
    }
    if (actionres[0].action === 'create_playlist') {
        const playlist_name = params.find(p => p.playlist_name)?.playlist_name;
        await create_playlist(playlist_name, email);
        return true;
    }
    if (actionres[0].action === 'add_track_in_playlist') {
        const playlist_name = params.find(p => p.playlist_name)?.playlist_name;
        const track_name = params.find(p => p.track_name)?.track_name;
        await add_track_in_playlist(playlist_name, track_name, email);
        return true;
    }
    if (actionres[0].action === 'start_track') {
        const track_name = params.find(p => p.track_name)?.track_name;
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
 * Exécute les actions et réactions.
 * @async
 * @function execlink
 * @param {Object} link - Les liens entre les actions et réactions.
 * @param {Object} actionAssignment - Les actions et réactions.
 * @param {String} email - L'email de l'utilisateur.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Exécute les actions et réactions
 * await execlink(link, actionAssignment, email);
 * @example
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Action Reaction set' });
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
 * Execute les actions et réactions.
 * @async
 * @function makeActionReaction
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Execute les actions et réactions
 * await makeActionReaction();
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
