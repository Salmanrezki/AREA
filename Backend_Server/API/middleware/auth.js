/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les middlewares pour l'authentification
*/

const jwt = require('jsonwebtoken');
const { handleTokens } = require('../../DB/script/database');
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY;

/**
 * Middleware pour vérifier le token d'application (mobile ou web).
 * Ce middleware extrait le token d'application depuis l'en-tête d'autorisation et le compare avec les tokens valides stockés.
 * Il détermine ensuite si l'application est de type "mobile" ou "web" en fonction du token fourni.
 *
 * @async
 * @function verifyToken
 * @param {Object} req - L'objet de requête d'Express, qui contient les en-têtes HTTP et d'autres informations relatives à la requête.
 * @param {Object} res - L'objet de réponse d'Express, utilisé pour envoyer des réponses HTTP au client.
 * @param {Function} next - La fonction middleware suivante à appeler si l'authentification est réussie.
 *
 * @returns {Promise<void>} - Si l'authentification échoue, renvoie une réponse JSON avec un message d'erreur et un statut HTTP 401 ou 403.
 *                            Si elle réussit, la fonction continue vers le middleware suivant.
 *
 * @throws {Error} Si une erreur survient lors de la vérification du token, une réponse avec un message d'erreur et un statut HTTP 403 est renvoyée.
 *
 * @example
 * // Utilisation dans une route protégée
 * router.get('/protected-route', verifyToken, (req, res) => {
 *     res.send(`L'application est de type ${req.appType}`);
 * });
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
 * Middleware pour vérifier et valider le token JWT d'un utilisateur.
 * Ce middleware extrait le token JWT de l'en-tête d'autorisation, le valide en utilisant la clé secrète, et 
 * décode les informations utilisateur, qui sont ensuite stockées dans l'objet `req`.
 *
 * @function verifyUserToken
 * @param {Object} req - L'objet de requête d'Express, contenant l'en-tête HTTP où est stocké le token JWT.
 * @param {Object} res - L'objet de réponse d'Express, utilisé pour envoyer des messages HTTP au client.
 * @param {Function} next - La fonction middleware suivante à exécuter si la vérification est réussie.
 *
 * @returns {void} - Si la validation échoue, une réponse JSON avec un message d'erreur et un statut HTTP 401 ou 403 est renvoyée.
 *                   Si elle réussit, les informations décryptées de l'utilisateur sont ajoutées à `req.user`.
 *
 * @throws {Error} Si le token JWT est invalide ou absent, une réponse avec un message d'erreur est envoyée.
 *
 * @example
 * // Utilisation dans une route protégée
 * router.get('/protected-user', verifyUserToken, (req, res) => {
 *     res.send(`Utilisateur connecté: ${req.user.email}`);
 * });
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
