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
