/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** timer
*/

const express = require('express');
const router = express.Router();
const { getActionFromComponent } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');

/**
 * Récupère une liste d'actions associées au composant Timer depuis la base de données.
 *
 * @param {Object} req - L'objet de requête contenant les détails de la requête HTTP.
 * @param {Object} res - L'objet de réponse utilisé pour envoyer une réponse au client.
 *
 * @returns {Promise<void>} Une promesse qui se résout lorsque la réponse est envoyée.
 *
 * @example
 * // Exemple d'utilisation :
 * router.get('/components/timer', verifyUserToken, getTimerComponents);
 */
async function getTimerComponents(req, res) {
    const action = { component: "Timer" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/timer', verifyUserToken, getTimerComponents);

/**
 * Renvoie a l'utilisateur connected to timer
 */
async function connectionTimer(req, res) {
    res.status(200).send('Connected to Timer');
}
router.post('/components/timer/connect', verifyUserToken, connectionTimer);

/**
 * Renvoie a l'utilisateur disconnect to timer
 */
async function disconnectTimer(req, res) {
    res.status(200).json({ message: 'Disconnect Timer' });
}
router.get('/components/timer/disconnect', verifyUserToken, disconnectTimer);

/**
 * Renvoie a l'utilisateur connected tout le temps
 */
async function getTimerstatus(req, res) {
    res.status(200).json({ message: 'connected' });
}
router.get('/components/timer/status', verifyUserToken, getTimerstatus);

module.exports = router;