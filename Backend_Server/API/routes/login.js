/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour l'authentification
*/

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { loginUser } = require('../../DB/script/queriesfonction');
const { verifyToken } = require('../middleware/auth');
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY;
const JWT_EXPIRATION = process.env.JWT_EXPIRATION;

/**
 * Authentifie un utilisateur et génère un token JWT si la connexion réussit.
 *
 * @async
 * @function loginUserHandler
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'erreur et un token JWT si réussi.
 *
 * @example
 * // Route pour authentifier un utilisateur
 * router.get('/login', verifyToken, loginUserHandler);
 */
async function loginUserHandler(req, res) {
    const user = {
        email: req.body.email,
        password: req.body.password
    };
    if (!user.email || !user.password)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (user.password.length < 6)
        return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
    if (user.password.length > 20)
        return res.status(400).json({ message: 'Le mot de passe ne doit pas dépasser 20 caractères.' });
    if (!user.email.includes('@'))
        return res.status(400).json({ message: 'Veuillez fournir une adresse email valide.' });
    try {
        const result = await loginUser(user);
        if (result && result.error)
            return res.status(400).json({ message: result.error });
        const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: JWT_EXPIRATION });
        res.status(200).json({ message: `Connexion réussie pour ${user.email}.`, token });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}

router.post('/login', loginUserHandler);

module.exports = router;
