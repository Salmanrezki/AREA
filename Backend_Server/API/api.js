/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** api
*/

const express = require('express');
const crypto = require('crypto');
const { insertToken, getToken } = require('../DB/script/database');
const routes = require('./routes');
const app = express();
const API_PORT = 4242;

app.use(express.json());

/**
 * Génère un token aléatoire de 32 octets et le retourne sous forme de chaîne hexadécimale.
 * @returns {string} Un token aléatoire en hexadécimal.
 */
function generateToken() {
    return crypto.randomBytes(32).toString('hex');
}

/**
 * Gère le stockage et la récupération des tokens dans la base de données.
 * Si les tokens n'existent pas, ils sont générés et sauvegardés dans la base de données.
 * @returns {Object|null} Les tokens si présents, sinon génère de nouveaux tokens.
 */
async function handleTokens() {
    const mobileAppToken = await getToken('mobile');
    const webAppToken = await getToken('web');

    if (!mobileAppToken || !webAppToken) {
        const newMobileToken = generateToken();
        const newWebToken = generateToken();
        await insertToken('mobile', newMobileToken);
        await insertToken('web', newWebToken);
        console.log('Nouveaux tokens générés et sauvegardés dans la base de données.');
        return { mobileAppToken: newMobileToken, webAppToken: newWebToken };
    }
    return { mobileAppToken, webAppToken };
}

/**
 * Middleware pour vérifier si le token dans les en-têtes de requête est valide.
 * Le token doit être présent dans l'en-tête `Authorization` sous la forme `Bearer <token>`.
 * Si le token est valide, la requête passe à la route suivante, sinon une erreur est renvoyée.
 * @param {Object} req - L'objet de requête Express.
 * @param {Object} res - L'objet de réponse Express.
 * @param {Function} next - La fonction de middleware suivante à appeler.
 * @returns {void} Renvoie une réponse JSON en cas d'erreur ou appelle `next()` si le token est valide.
 */
async function verifyToken(req, res, next) {
    const { mobileAppToken, webAppToken } = await handleTokens();
    const tokenFromRequest = req.headers['authorization'];

    if (!tokenFromRequest)
        return res.status(401).json({ message: 'Token manquant' });

    if (tokenFromRequest === `Bearer ${mobileAppToken}`)
        req.appType = 'mobile';
    else if (tokenFromRequest === `Bearer ${webAppToken}`)
        req.appType = 'web';
    else
        return res.status(403).json({ message: 'Token invalide' });

    next();
}

/**
 * Démarre l'API sur le port spécifié.
 */
function startApi() {
    app.use(verifyToken);
    app.use('/', routes);

    app.listen(API_PORT, async () => {
        console.log(`API démarrée sur le port ${API_PORT} et l'IP http://localhost:${API_PORT}`);
        const tokens = await handleTokens();
        console.log('Tokens actuels :', tokens);
    });
}

module.exports = { startApi };
