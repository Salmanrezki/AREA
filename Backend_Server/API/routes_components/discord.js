/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les composants discord
** les routes sont protégées par un token
** voici les routes disponibles:
** - /components/discord
*/

const express = require('express');
const router = express.Router();
const { getActionFromComponent } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');
const { getProfile } = require('../../DB/script/queriesfonction');
const { setDiscordToken } = require('../../DB/script/queriesfonction');
const { getDiscordTokenUserEmail } = require('../../DB/script/queriesfonction');
const { deleteDiscordToken } = require('../../DB/script/queriesfonction');
const { DiscordTokenExist } = require('../../DB/script/queriesfonction');

/**
 * Récupère la liste des composants Discord disponibles.
 * @async
 * @function getDiscordComponents
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec la liste des composants Discord disponibles.
 * @example
 * // Route pour récupérer la liste des composants Discord
 * router.get('/components/discord', getDiscordComponents);
 */
async function getDiscordComponents(req, res) {
    const action = { component: "discord" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/discord', verifyUserToken, getDiscordComponents);

/**
 * Connecte l'utilisateur au webhook Discord.
 *
 * @async
 * @function connectiondiscord
 * @param {Object} req - L'objet de requête Express, contenant les informations de la requête.
 * @param {Object} res - L'objet de réponse Express, utilisé pour envoyer une réponse au client.
 * @returns {Promise<void>} Répond avec le statut HTTP 200 et un message indiquant la connexion réussie au webhook Discord.
 *                          Répond avec le statut HTTP 400 et un message d'erreur si l'URL du webhook est manquante.
 *                          Répond avec le statut HTTP 400 et un message d'erreur si l'utilisateur n'existe pas.
 * @example
 * // Route pour se connecter au webhook Discord
 * router.post('/components/discord/connect', verifyUserToken, connectiondiscord);
 */
async function connectiondiscord(req, res) {
    webhookUrl = req.body.webhooks;
    if (!webhookUrl) {
        webhookUrl = "";
        return res.status(400).send('Webhook URL is required');
    }
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = {
        UserId: profile[0].id,
        UserEmail: profile[0].email,
        webhook: webhookUrl
    }
    const userEmail = await getDiscordTokenUserEmail(profile[0].id);
    if (userEmail) {
        const action = { UserId :profile[0].id }
        await deleteDiscordToken(action);
    }
    await setDiscordToken(action);
    res.status(200).send('Connected to Discord webhook');
}
router.post('/components/discord/connect', verifyUserToken, connectiondiscord);

/**
 * Disconnects the user from their Discord account.
 *
 * @async
 * @function disconnectdiscord
 * @param {Object} req - The Express request object, containing the request information.
 * @param {Object} res - The Express response object, used to send a response to the client.
 * @returns {Promise<void>} Responds with HTTP status 200 and a message indicating successful disconnection from Discord.
 *                          Responds with HTTP status 400 and an error message if the user is not connected to Discord.
 *                          Responds with HTTP status 400 and an error message if the user does not exist.
 */
async function disconnectdiscord(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const userEmail = await getDiscordTokenUserEmail(profile[0].id);
    if (!userEmail)
        return res.status(400).json({ error: 'User not connected to Discord' });
    const action = { UserId :profile[0].id }
    await deleteDiscordToken(action);
    res.status(200).json({ message: 'Disconnect Discord' });
}
router.get('/components/discord/disconnect', verifyUserToken, disconnectdiscord);

/**
 * Retrieves the status of the user's Discord connection.
 *
 * @async
 * @function getdiscordstatus
 * @param {Object} req - The Express request object, containing the request information.
 * @param {Object} res - The Express response object, used to send a response to the client.
 * @returns {Promise<void>} Responds with HTTP status 200 and a JSON object with a 'message' property indicating the user's Discord connection status.
 *                          Responds with HTTP status 400 and a JSON object with an 'error' property if the user does not exist.
 *                          Responds with HTTP status 400 and a JSON object with a 'message' property indicating 'disconnected' if the user is not connected to Discord.
 */

async function getdiscordstatus(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const user = { UserId: profile[0].id, UserEmail: profile[0].email };
    const tokenExist = await DiscordTokenExist(user);
    if (!tokenExist)
        return res.status(400).json({ message: 'disconnected' });
    res.status(200).json({ message: 'connected' });
}
router.get('/components/discord/status', verifyUserToken, getdiscordstatus);

module.exports = router;
