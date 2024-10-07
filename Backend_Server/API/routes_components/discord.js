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

module.exports = router;
