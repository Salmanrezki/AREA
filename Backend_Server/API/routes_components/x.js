const express = require('express');
const router = express.Router();
const { TwitterApi } = require('twitter-api-v2');
const { verifyUserToken } = require('../middleware/auth');
const { setXToken, getXToken, deleteXToken, XTokenExist, getProfile } = require('../../DB/script/queriesfonction');
require('dotenv').config();

/**
 * Connexion à X pour générer une URL d'autorisation.
 * @async
 */
async function connectX(req, res) {
    try {
        const clientId = process.env.X_CLIENT_ID;
        const clientSecret = process.env.X_CLIENT_SECRET;
        const redirectUri = "http://localhost:4242/callbackX";

        if (!clientId || !clientSecret) {
            return res.status(400).json({ error: 'client_id et client_secret sont requis' });
        }

        const profile = await getProfile(req.user);
        if (!profile || profile.error) {
            return res.status(400).json({ error: 'Utilisateur non existant' });
        }

        const userId = profile[0].id;
        const userEmail = profile[0].email;

        const twitterClient = new TwitterApi({ clientId, clientSecret });
        const { url, codeVerifier, state } = twitterClient.generateOAuth2AuthLink(redirectUri, {
            scope: ['tweet.read', 'tweet.write', 'users.read'],
        });

        // Sauvegarder le codeVerifier et l'état dans la session pour vérification plus tard
        req.session.codeVerifier = codeVerifier;
        req.session.state = state;

        // Retourner l'URL d'authentification
        res.status(200).json({ authUrl: url });
    } catch (error) {
        console.error('Erreur lors de la connexion à X:', error.message);
        res.status(500).json({ error: 'Erreur lors de la connexion à X' });
    }
}
router.post('/components/x/connect', verifyUserToken, connectX);

/**
 * Callback pour traiter la réponse OAuth de X.
 * @async
 */
async function callbackX(req, res) {
    const code = req.query.code;

    if (!code) {
        return res.status(400).json({ error: 'Code d\'autorisation manquant' });
    }

    try {
        const clientId = process.env.X_CLIENT_ID;
        const clientSecret = process.env.X_CLIENT_SECRET;
        const redirectUri = "http://localhost:4242/callbackX";

        const twitterClient = new TwitterApi({ clientId, clientSecret });
        const { accessToken, refreshToken } = await twitterClient.loginWithOAuth2({
            code,
            codeVerifier: req.session.codeVerifier,
            redirectUri,
        });

        const profile = await getProfile(req.user);
        const userId = profile[0].id;
        const userEmail = profile[0].email;

        // Stocker le token dans la base de données
        const tokenData = {
            user_id: userId,
            user_email: userEmail,
            access_token: accessToken,
            refresh_token: refreshToken,
        };
        const tokenExists = await XTokenExist(tokenData);

        if (!tokenExists) {
            await setXToken(tokenData);
            res.send("Token X créé avec succès");
        } else {
            res.send("Token X existant");
        }
    } catch (error) {
        console.error('Erreur lors de l\'échange du code OAuth:', error);
        res.status(500).json({ error: 'Erreur lors de l\'échange du code OAuth' });
    }
}
router.get('/callbackX', callbackX);

module.exports = router;
