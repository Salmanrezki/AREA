/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour supprimer un compte utilisateur
*/

const express = require('express');
const router = express.Router();
const { verifyUserToken } = require('../middleware/auth');
const { eraseAccount } = require('../../DB/script/queriesfonction');

/**
 * Supprime le compte de l'utilisateur connecté.
 *
 * @async
 * @function eraseAccountHandler
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'échec.
 *
 * @example
 * // Route pour supprimer un compte utilisateur
 * router.get('/eraseAccount', verifyUserToken, eraseAccountHandler);
 */
async function eraseAccountHandler(req, res) {
    const user = {
        email: req.user.email,
    };
    try {
        const userInfo = await eraseAccount(user);
        if (!userInfo || userInfo.error)
            return res.status(400).json({ message: userInfo.error });
        res.status(200).json({ message: 'Compte supprimé avec succès.', userInfo });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}

router.get('/eraseAccount', verifyUserToken, eraseAccountHandler);

module.exports = router;
