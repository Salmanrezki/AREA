/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** eraseAccount
*/

const express = require('express');
const router = express.Router();
const { verifyUserToken } = require('../middleware/auth');
const { eraseAccount } = require('../../DB/script/queriesfonction');

/**
 * Route pour supprimer l'utilisateur connecter
 * @route GET /register
 * @returns {Object} Renvoie un message JSON indiquant le succès ou l'échec de l'enregistrement.
 */
router.get('/eraseAccount', verifyUserToken, async (req, res) => {
    const user = {
        email: req.user.email,
    };
    const userInfo = await eraseAccount(user);
    if (!userInfo || userInfo.error)
        return res.status(400).json({ message: userInfo.error });
    res.status(200).json({ message: 'Compte supprimé avec succès.', userInfo });
});

module.exports = router;
