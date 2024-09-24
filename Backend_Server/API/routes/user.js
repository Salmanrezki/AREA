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
 * Route protégée pour l'utilisateur connecté.
 * @route GET /protected/user
 */
router.get('/user', verifyUserToken, async (req, res) => {
    const user = {
        email: req.user.email,
    };
    const userInfo = await getProfile(user);
    if (!userInfo || userInfo.error)
        return res.status(400).json({ message: userInfo.error });
    res.status(200).json({ message: 'Informations utilisateur récupérées avec succès.', userInfo });
});

module.exports = router;
