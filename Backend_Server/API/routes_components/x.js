const express = require('express');
const router = express.Router();
const { TwitterApi } = require('twitter-api-v2');
const { twitterAddTokenDB, getActionFromComponent, getProfile, twitterTokenExist, deleteTwitterToken } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');
require('dotenv').config();

/**
 * Récupère la liste des composants Twitter disponibles.
 * @async
 * @function getTwitterComponents
 * @param {Object} req - L'objet request d'Express.
 * @param {Object} res - L'objet response d'Express.
 * @returns {Promise<void>}
 */
async function getTwitterComponents(req, res) {
    const action = { component: "twitter" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/twitter', verifyUserToken, getTwitterComponents);

/**
 * Connecte l'utilisateur à son compte Twitter.
 * @async
 * @function connectTwitter
 * @param {Object} req - L'objet request d'Express.
 * @param {Object} res - L'objet response d'Express.
 * @returns {Promise<void>}
 */
async function connectTwitter(req, res) {
    const credentials = {
        client_id: req.body.client_id,
        client_secret: req.body.client_secret,
        redirect_uris: req.body.redirect_uris,
        urlfront: req.body.urlfront,
    };
    
    if (!credentials.client_id || !credentials.client_secret || !credentials.redirect_uris) {
        res.status(400).json({ error: 'Veuillez fournir toutes les informations nécessaires.' });
        return;
    }

    const { client_id, client_secret, redirect_uris } = credentials;
    const twitterClient = new TwitterApi({
        clientId: client_id,
        clientSecret: client_secret,
    });

    const profile = await getProfile(req.user);
    if (!profile || profile.error) {
        res.status(400).json({ error: 'Utilisateur non existant' });
        return;
    }

    let IP_SERVER = process.env.IP_SERVER || 'localhost';
    let API_PORT = process.env.API_PORT || 4242;
    credentials.redirect_uris = `http://${IP_SERVER}:${API_PORT}/oauth2callback`;

    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await twitterTokenExist(user);
    if (tokenExist) {
        res.status(200).json({ message: 'Token existant' });
        return;
    }

    const { url, codeVerifier, state } = twitterClient.generateOAuth2AuthLink(redirect_uris, {
        scope: ['tweet.read', 'tweet.write', 'users.read'],
    });

    req.session.codeVerifier = codeVerifier;
    req.session.state = state;
    res.status(200).json({ authUrl: url });
}

router.post('/components/twitter/connect', verifyUserToken, connectTwitter);

/**
 * Déconnecte l'utilisateur de son compte Twitter.
 * @async
 * @function disconnectTwitter
 * @param {Object} req - L'objet request d'Express.
 * @param {Object} res - L'objet response d'Express.
 * @returns {Promise<void>}
 */
async function disconnectTwitter(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error) return res.status(400).json({ error: 'Utilisateur non existant' });
    
    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await twitterTokenExist(user);
    if (!tokenExist) return res.status(400).json({ message: 'Token inexistant' });
    
    await deleteTwitterToken(user);
    res.status(200).json({ message: 'Token supprimé' });
}
router.get('/components/twitter/disconnect', verifyUserToken, disconnectTwitter);

/**
 * Récupère le status de la connexion Twitter de l'utilisateur.
 * @async
 * @function getTwitterStatus
 * @param {Object} req - L'objet request d'Express.
 * @param {Object} res - L'objet response d'Express.
 * @returns {Promise<void>}
 */
async function getTwitterStatus(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error) return res.status(400).json({ error: 'Utilisateur non existant' });

    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await twitterTokenExist(user);
    if (!tokenExist) return res.status(400).json({ message: 'disconnected' });

    res.status(200).json({ message: 'connected' });
}
router.get('/components/twitter/status', verifyUserToken, getTwitterStatus);

module.exports = router;
