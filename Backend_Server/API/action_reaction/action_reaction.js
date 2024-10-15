/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les actions reactions
** les routes sont protégées par un token
** voici les routes disponibles:
** - /setActionReaction
** - /removeActionReaction
** - /getActionReaction
** - /getAllActionReaction
*/

const express = require('express');
const router = express.Router();
const { verifyUserToken } = require('../middleware/auth');
const { setActionReaction } = require('../../DB/script/queriesfonction');
const { getActionReaction } = require('../../DB/script/queriesfonction');
const { getAllActionReaction } = require('../../DB/script/queriesfonction');
const { getProfile } = require('../../DB/script/queriesfonction');
const { removeActionReaction } = require('../../DB/script/queriesfonction');
const { enableActionReaction } = require('../../DB/script/queriesfonction');
const { disableActionReaction } = require('../../DB/script/queriesfonction');
const { getActionFromId } = require('../../DB/script/queriesfonction');
const { getActions } = require('../../DB/script/queriesfonction');


/**
 * Définit une action reaction.
 * @async
 * @function setActionReactio
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Route pour définir une action reaction
 * router.post('/setActionReaction', setActionReactio);
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Action Reaction set' });
 */
async function setActionReactio(req, res) {
    const data = req.body;
    const name = data.find(item => item.name);
    if (!name) {
        return res.status(400).json({ error: 'Le champ "name" est requis.' });
    }
    const actions = data.filter(item =>
        item.action_id && item.component && typeof item.params !== 'undefined'
    );
    if (actions.length < 2)
        return res.status(400).json({ error: 'Au moins 2 actions valides sont requises.' });
    const link = data.find(item => item.link && typeof item.link === 'object');
    if (!link)
        return res.status(400).json({ error: 'Le champ "link" est requis et doit être un objet valide.' });
    const actionString = JSON.stringify(actions);
    const linkString = JSON.stringify(link.link);
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = {
        enable: true,
        user_id: profile[0].id,
        user_email: profile[0].email,
        name: name.name,
        assignments: actionString,
        links: linkString
    }
    const actionReaction = await getActionReaction(action);
    if (!actionReaction || actionReaction.error) {
        await setActionReaction(action);
        res.status(200).json({ message: 'Action Reaction set' });
    } else {
        // si l'action existe déjà, on ne l'update
        await removeActionReaction(actionReaction[0].id);
        await setActionReaction(action);
        res.status(200).json({ message: 'Action Reaction updated' });
    }
}
router.post('/setActionReaction', verifyUserToken, setActionReactio);

/**
 * Supprime une action reaction.
 * @async
 * @function removeActionReactio
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Route pour supprimer une action reaction
 * router.post('/removeActionReaction', removeActionReactio);
 * @example
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Action Reaction removed' });
 */
async function removeActionReactio(req, res) {
    const name = req.body.name;
    if (!name)
        return res.status(400).json({ error: 'Le champ "name" est requis.' });
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = {
        user_id: profile[0].id,
        name: name,
    }
    const actionReaction = await getActionReaction(action);
    if (!actionReaction || actionReaction.error)
        return res.status(400).json({ error: 'Action Reaction non existante' });
    await removeActionReaction(action);
    res.status(200).json({ message: 'Action Reaction removed' });
}

router.post('/removeActionReaction', verifyUserToken, removeActionReactio);

/**
 * Récupère toutes les actions reaction.
 * @async
 * @function getActionReactio
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec l'action reaction.
 * @example
 * // Route pour récupérer une action reaction
 * router.post('/getActionReaction', getActionReactio);
 */
async function getAllActionReactio(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = { user_id: profile[0].id };
    const actionReaction = await getAllActionReaction(action);
    if (!actionReaction || actionReaction.error)
        return res.status(400).json({ error: 'Action Reaction non existante' });
    const cleanedActionReactions = actionReaction.map(reaction => {
        return {
            ...reaction,
            assignments: JSON.parse(reaction.assignments),
            links: JSON.parse(reaction.links)
        };
    });
    res.status(200).json(cleanedActionReactions);
}

router.post('/getAllActionReaction', verifyUserToken, getAllActionReactio);

/**
  * Récupère une action reaction.
  * @async
  * @function getActionReactio
  * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
  * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
  * @returns {Promise<void>} Renvoie une réponse HTTP avec l'action reaction.
  * @example
  * // Route pour récupérer une action reaction
  * router.post('/getActionReaction', getActionReactio);
  */
async function getActionReactio(req, res) {
    const name = req.body.name;
    if (!name)
        return res.status(400).json({ error: 'Le champ "name" est requis.' });
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = {
        user_id: profile[0].id,
        name: name,
    }
    const actionReaction = await getActionReaction(action);
    if (!actionReaction || actionReaction.error)
        return res.status(400).json({ error: 'Action Reaction non existante' });
    const cleanedActionReactions = actionReaction.map(reaction => {
        return {
            ...reaction,
            assignments: JSON.parse(reaction.assignments),
            links: JSON.parse(reaction.links)
        };
    });
    res.status(200).json(cleanedActionReactions);
}
router.post('/getActionReaction', verifyUserToken, getActionReactio);

/**
 * Active une action reaction.
 * @async
 * @function enableActionReactio
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Route pour activer une action reaction
 * router.post('/enableActionReaction', enableActionReactio);
 * @example
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Action Reaction enabled' });
 * @example
 * // Renvoie une réponse HTTP avec un message d'erreur
 * res.status(400).json({ error: 'Action Reaction non existante' });
 */
async function enableActionReactio(req, res) {
    const name = req.body.name;
    if (!name) {
        return res.status(400).json({ error: 'Le champ "name" est requis.' });
    }
    const profile = await getProfile(req.user);
    if (!profile || profile.error) {
        return res.status(400).json({ error: 'Utilisateur non existant' });
    }
    const action = {
        user_id: profile[0].id,
        name: name,
    }
    const actionReaction = await enableActionReaction(action);
    if (!actionReaction || actionReaction.error) {
        return res.status(400).json({ error: 'Action Reaction non existante' });
    }
    res.status(200).json({ message: 'Action Reaction enabled' });
}
router.post('/enableActionReaction', verifyUserToken, enableActionReactio);

/**
 * Désactive une action reaction.
 * @async
 * @function disableActionReactio
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Route pour désactiver une action reaction
 * router.post('/disableActionReaction', disableActionReactio);
 * @example
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Action Reaction disabled' });
 * @example
 * // Renvoie une réponse HTTP avec un message d'erreur
 * res.status(400).json({ error: 'Action Reaction non existante' });
 */
async function disableActionReactio(req, res) {
    const name = req.body.name;
    if (!name)
        return res.status(400).json({ error: 'Le champ "name" est requis.' });
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const action = {
        user_id: profile[0].id,
        name: name,
    }
    const actionReaction = await disableActionReaction(action);
    if (!actionReaction || actionReaction.error)
        return res.status(400).json({ error: 'Action Reaction non existante' });
    res.status(200).json({ message: 'Action Reaction disabled' });
}
router.post('/disableActionReaction', verifyUserToken, disableActionReactio);

/**
 * Récupère une action.
 * @async
 * @function getaction
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec l'action.
 * @example
 * // Route pour récupérer une action
 * router.post('/getAction', getaction);
 */
async function getaction(req, res) {
    const actionId = req.body.actionId;
    if (!actionId)
        return res.status(400).json({ error: 'Le champ "actionId" est requis.' });
    const action = { id: actionId };
    const result = await getActionFromId(action);
    if (!result || result.error)
        return res.status(400).json({ error: 'Action non existante' });
    res.status(200).json(result);
}
router.post('/getAction', verifyUserToken, getaction);


async function getAllaction(req, res) {
    const actions = await getActions();
    if (!actions || actions.error)
        return res.status(400).json({ error: 'Aucune action trouvée' });
    res.status(200).json(actions);
}
router.get('/getAllAction', verifyUserToken, getAllaction);

module.exports = router;
