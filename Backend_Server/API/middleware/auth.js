/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** auth
*/

const jwt = require('jsonwebtoken');
const { handleTokens } = require('../../DB/script/database');
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY;

/**
 * Middleware pour vérifier le token d'application.
 * @param {Object} req Requête
 * @param {Object} res Réponse
 */
async function verifyToken(req, res, next) {
    const { mobileAppToken, webAppToken } = await handleTokens();
    const tokenFromRequest = req.headers['authorization'];

    if (!tokenFromRequest)
        return res.status(401).json({ message: 'App Token manquant' });

    if (tokenFromRequest === `Bearer ${mobileAppToken}`)
        req.appType = 'mobile';
    else if (tokenFromRequest === `Bearer ${webAppToken}`)
        req.appType = 'web';
    else
        return res.status(403).json({ message: 'App Token invalide' });

    next();
}

/**
 * Middleware pour vérifier le token JWT de l'utilisateur.
 * @param {Object} req Requête
 * @param {Object} res Réponse
 */
function verifyUserToken(req, res, next) {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).json({ message: 'User Token manquant' });
    }

    const userToken = token.split(' ')[1];  // Supposons que le token soit envoyé comme `Bearer <token>`

    jwt.verify(userToken, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'User Token invalide' });
        }

        req.user = decoded;  // Stocker les infos décodées de l'utilisateur dans la requête
        next();
    });
}

module.exports = { verifyToken, verifyUserToken };
