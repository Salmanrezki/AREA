/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les composants en général
** les routes sont protégées par un token
** voici les routes disponibles:
** - /components
*/

const express = require('express');
const router = express.Router();
const { getActions } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');

/**
 * Récupère la liste des composants disponibles.
 * @async
 * @function getComponents
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec la liste des composants disponibles.
 * @example
 * // Route pour récupérer la liste des composants
 * router.get('/components/list', getComponents);
 */
async function getComponents(req, res) {
    let comp = [];
    const actions = await getActions();
    if (!actions || actions.error) {
        res.status(400).json({ message: actions.error });
        return;
    }
    for (let i = 0; i < actions.length; i++) {
        if (!comp.includes(actions[i].component)) {
            comp.push(actions[i].component);
        }
    }
    res.status(200).json(comp);
}
router.get('/components', verifyUserToken, getComponents);

module.exports = router;
