/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les composants spotify
** les routes sont protégées par un token
** voici les routes disponibles:
** - /components/spotify
** - /components/spotify/connect
** - /components/spotify/disconnect
** - /components/spotify/status
*/

const express = require('express');
const router = express.Router();
const querystring = require('querystring');
const { getActionFromComponent } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');
const { setSpotifyToken } = require('../../DB/script/queriesfonction');
const { getProfile } = require('../../DB/script/queriesfonction');
const { deleteSpotifyToken } = require('../../DB/script/queriesfonction');
const { SpotifyTokenExist } = require('../../DB/script/queriesfonction');
const axios = require('axios');

router.use(express.urlencoded({ extended: true }));

/**
 * Récupère la liste des composants spotify disponibles.
 * @async
 * @function getSpotifyComponents
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec la liste des composants Spotify disponibles.
 * @example
 * // Route pour récupérer la liste des composants Spotify
 * router.get('/components/Spotify, getSpotifyComponents);
 */
async function getSpotifyComponents(req, res) {
    const action = { component: "spotify" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/spotify', verifyUserToken, getSpotifyComponents);

let client_id, client_secret, redirect_uri, user_id, user_email;

/**
 * Connecte l'utilisateur à son compte Spotify.
 * @async
 * @function connectionSpotify
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête (client_id, client_secret, redirect_uri).
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec l'URL d'autorisation Spotify pour l'authentification de l'utilisateur.
 * @throws {Error} Renvoie une erreur HTTP 400 si des informations requises (client_id, client_secret, redirect_uri) sont manquantes.
 * @throws {Error} Renvoie une erreur HTTP 400 si l'utilisateur n'existe pas.
 * @throws {Error} Renvoie une erreur HTTP 500 en cas d'échec lors de la connexion à Spotify.
 * @example
 * // Route pour connecter l'utilisateur à son compte Spotify
 * router.post('/components/spotify/connect', connectionSpotify);
 * @example
 * // Requête HTTP POST vers la route /components/spotify/connect
 * const response = await fetch('/components/spotify/connect', {
 *    method: 'POST',
 *    headers: { 'Content-Type': 'application/json' },
 *    body: JSON.stringify({ client_id: 'votre_client_id', client_secret: 'votre_client_secret', redirect_uri: 'http://localhost:4242/callbackSpotify' }),
 * });
 * @example
 * // Réponse JSON attendue
 * {
 *   "authUrl": "https://accounts.spotify.com/authorize?client_id=xxx&response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A4242%2FcallbackSpotify&scope=user-follow-modify%20..."
 * }
 */
async function callbackSpotify(req, res) {
    const code = req.query.code;
    if (!code)
        return res.status(400).json({ error: 'Code d\'autorisation manquant' });
    try {
        const authOptions = {
            method: 'post',
            url: 'https://accounts.spotify.com/api/token',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            data: querystring.stringify({
                code: code,
                redirect_uri: redirect_uri || "http://localhost:4242/components/spotify/callback",
                grant_type: 'authorization_code',
                client_id: client_id,
                client_secret: client_secret,
            }),
        };
        const response = await axios(authOptions);
        const token = {
            UserId: user_id,
            UserEmail: user_email,
            access_token: response.data.access_token,
            refresh_token: response.data.refresh_token,
            client_id: client_id,
            client_secret: client_secret,
        };
        const tokenExist = await SpotifyTokenExist(token);
        if (!tokenExist) {
            await setSpotifyToken(token);
            res.send("Token Spotify créé avec succès");
        } else
            res.send("Token Spotify existant, vous pouvez maintenant utiliser Spotify");
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de l\'échange du code d\'autorisation' });
    }
}
router.get('/callbackSpotify', callbackSpotify);

/**
 * Connecte l'utilisateur à Spotify et renvoie l'URL d'autorisation.
 * @async
 * @function connectionSpotify
 * @param {Object} req - La requête Express avec client_id, client_secret, et redirect_uri.
 * @param {Object} res - La réponse Express pour renvoyer l'URL d'autorisation.
 * @returns {void} Renvoie une URL Spotify pour l'authentification de l'utilisateur.
 * @throws {Error} Si des paramètres manquent ou si l'utilisateur n'existe pas.
 */
async function connectionSpotify(req, res) {
    try {
        client_id = req.body.client_id;
        client_secret = req.body.client_secret;
        redirect_uri = req.body.redirect_uri || "http://localhost:4242/callbackSpotify";

        if (!client_id || !client_secret || !redirect_uri)
            return res.status(400).json({ error: 'client_id, client_secret et redirect_uri sont requis' });

        const profile = await getProfile(req.user);
        if (!profile || profile.error)
            return res.status(400).json({ error: 'Utilisateur non existant' });

        user_id = profile[0].id;
        user_email = profile[0].email;
        const scope = 'user-follow-modify user-follow-read user-library-modify playlist-modify-public playlist-modify-private user-read-playback-state user-read-currently-playing';
        const params = querystring.stringify({
            response_type: 'code',
            client_id: client_id,
            scope: scope,
            redirect_uri: redirect_uri,
        });
        const authUrl = `https://accounts.spotify.com/authorize?${params}`;
        res.status(200).json({ authUrl });
    } catch (error) {
        console.error('Erreur lors de la connexion à Spotify:', error.message);
        res.status(500).json({ error: 'Erreur lors de la connexion à Spotify' });
    }
}
router.post('/components/spotify/connect', verifyUserToken, connectionSpotify);

/**
 * Déconnecte l'utilisateur à Spotify
 * @async
 * @function connectionSpotify
 * @param {Object} req - La requête Express avec client_id, client_secret, et redirect_uri.
 * @param {Object} res - La réponse Express pour renvoyer l'URL d'autorisation.
 * @returns {void} Renvoie un message de déconnexion.
 */
async function disconnectSpotify(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const user = { UserId: profile[0].id, UserEmail: profile[0].email };
    const tokenExist = await SpotifyTokenExist(user);
    if (!tokenExist)
        return res.status(400).json({ message: 'Token inexistant' });
    const restoken = await deleteSpotifyToken(user);
    if (!restoken)
        return res.status(500).json({ error: 'Erreur lors de la suppression du token' });
    res.status(200).json({ message: 'Token supprimé' });
}
router.get('/components/spotify/disconnect', verifyUserToken, disconnectSpotify);

/**
 * Retourne le status de connexion de l'utilisateur à Spotify.
 * @async
 * @function connectionSpotify
 * @param {Object} req - La requête Express avec client_id, client_secret, et redirect_uri.
 * @param {Object} res - La réponse Express pour renvoyer l'URL d'autorisation.
 * @returns {void} Renvoie connected ou disconnected.
 */
async function getSpotifystatus(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const user = { UserId: profile[0].id, UserEmail: profile[0].email };
    const tokenExist = await SpotifyTokenExist(user);
    if (!tokenExist)
        return res.status(400).json({ message: 'disconnected' });
    res.status(200).json({ message: 'connected' });
}
router.get('/components/spotify/status', verifyUserToken, getSpotifystatus);

module.exports = router;
