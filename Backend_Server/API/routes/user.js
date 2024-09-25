/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** information
*/

const express = require('express');
const router = express.Router();
const { getProfile } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');

/**
 * Récupère les informations du profil de l'utilisateur connecté.
 *
 * @async
 * @function getUserProfile
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec les informations utilisateur ou une erreur.
 *
 * @example
 * // Route protégée pour récupérer le profil utilisateur
 * router.get('/user', verifyUserToken, getUserProfile);
 */
async function getUserProfile(req, res) {
    const user = {
        email: req.user.email,
    };
    try {
        const userInfo = await getProfile(user);
        if (!userInfo || userInfo.error) {
            return res.status(400).json({ message: userInfo.error });
        }
        res.status(200).json({ message: 'Informations utilisateur récupérées avec succès.', userInfo });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}

router.get('/user', verifyUserToken, getUserProfile);

module.exports = router;
