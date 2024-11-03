/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les composants calendar
** les routes sont protégées par un token
** voici les routes disponibles:
** - /components/calendar
** - /components/calendar/connect
** - /components/calendar/disconnect
** - /components/calendar/status
*/

const express = require('express');
const router = express.Router();
const { google } = require('googleapis');
const { googleAddTokenDB } = require('../../DB/script/queriesfonction');
const { getActionFromComponent } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');
const { getProfile } = require('../../DB/script/queriesfonction');
const { googleTokenExist } = require('../../DB/script/queriesfonction');
const { deleteGoogleToken } = require('../../DB/script/queriesfonction');
require('dotenv').config();

const SCOPES = [
    'https://www.googleapis.com/auth/gmail.readonly',
    'https://www.googleapis.com/auth/gmail.send',
    'https://www.googleapis.com/auth/calendar.readonly'
];

/**
 * Récupère la liste des composants calendar disponibles.
 * @async
 * @function getcalendarComponents
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec la liste des composants calendar disponibles.
 * @example
 * // Route pour récupérer la liste des composants calendar
 * router.get('/components/calendar', getcalendarComponents);
 */
async function getcalendarComponents(req, res) {
    const action = { component: "calendar" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/calendar', verifyUserToken, getcalendarComponents);

/**
 * Connecte l'utilisateur à son compte Google.
 * @async
 * @function connectionGoogle
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec l'URL de connexion Google.
 * @example
 * // Route pour connecter l'utilisateur à son compte Google
 * router.post('/components/calendar/connect', connectionGoogle);
 * // Renvoie une réponse HTTP avec l'URL de connexion Google
 * res.status(200).json({ authUrl });
 * @example
 * // Requête HTTP POST vers la route /components/calendar/connect
 * const response = await fetch('/components/calendar/connect', {
 *    method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ client_id, client_secret, redirect_uris }),
 * });
 */
async function connectionGoogle(req, res) {
    const credentials = {
        client_id: req.body.client_id,
        project_id: req.body.project_id,
        auth_uri: req.body.auth_uri,
        token_uri: req.body.token_uri,
        auth_provider_x509_cert_url: req.body.auth_provider_x509_cert_url,
        client_secret: req.body.client_secret,
        redirect_uris: req.body.redirect_uris,
        urlfront: req.body.urlfront,
    };
    if (!credentials.client_id || !credentials.client_secret || !credentials.auth_uri || !credentials.token_uri || !credentials.auth_provider_x509_cert_url || !credentials.redirect_uris) {
        res.status(400).json({ error: 'Veuillez fournir toutes les informations nécessaires.' });
        return;
    }
    const { client_id, client_secret, redirect_uris } = credentials;
    const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);
    const profile = await getProfile(req.user);
    if (!profile || profile.error) {
        res.status(400).json({ error: 'Utilisateur non existant' });
        return;
    }
    let IP_SERVER = process.env.IP_SERVER;
    let API_PORT = process.env.API_PORT;
    if (!API_PORT)
        API_PORT = 8080;
    if (!IP_SERVER)
        IP_SERVER = 'localhost';
    credentials.redirect_uris = "http://${IP_SERVER}:${API_PORT}/oauth2callback";
    const clientid = client_id;
    const clientsecret = client_secret;
    const redirecturis = credentials.redirect_uris;
    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await googleTokenExist(user);
    if (tokenExist) {
        res.status(200).json({ message: 'Token existant' });
        return;
    }
    const authUrl = oAuth2Client.generateAuthUrl({ access_type: 'offline', scope: SCOPES });
    res.status(200).json({ authUrl });
    if (!credentials.urlfront)
        credentials.urlfront = 'http://localhost:5173/services';
    return new Promise((resolve, reject) => {
        router.get('/oauth2callback', async (req, res) => {
            const code = req.query.code;
            try {
                const { tokens } = await oAuth2Client.getToken(code);
                oAuth2Client.setCredentials(tokens);
                const user = {
                    user_id: profile[0].id,
                    user_email: profile[0].email,
                    access_token: tokens.access_token,
                    refresh_token: tokens.refresh_token,
                    scope: tokens.scope,
                    token_type: tokens.token_type,
                    expiry_date: tokens.expiry_date,
                    client_id: clientid,
                    client_secret: clientsecret,
                    redirect_uris: redirecturis,
                };
                await googleAddTokenDB(user);
                res.redirect(credentials.urlfront);
                resolve(oAuth2Client);
            } catch (error) {
                reject('Error retrieving access token', error);
            }
        }
        );
    });
}
router.post('/components/calendar/connect', verifyUserToken, connectionGoogle);

/**
 * Déconnecte l'utilisateur de son compte Google.
 * @async
 * @function disconnectGoogle
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de confirmation.
 * @example
 * // Route pour déconnecter l'utilisateur de son compte Google
 * router.get('/components/calendar/disconnect', disconnectGoogle);
 * // Renvoie une réponse HTTP avec un message de confirmation
 * res.status(200).json({ message: 'Token supprimé' });
 */
async function disconnectGoogle(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await googleTokenExist(user);
    if (!tokenExist)
        return res.status(400).json({ message: 'Token inexistant' });
    await deleteGoogleToken(user);
    res.status(200).json({ message: 'Token supprimé' });
}
router.get('/components/calendar/disconnect', verifyUserToken, disconnectGoogle);

/**
 * Récupère le status de la connexion calendar de l'utilisateur.
 * @async
 * @function getcalendarstatus
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec le status de la connexion calendar.
 * @example
 * // Route pour récupérer le status de la connexion calendar
 * router.get('/components/calendar/status', getcalendarstatus);
 */
async function getcalendarstatus(req, res) {
    const profile = await getProfile(req.user);
    if (!profile || profile.error)
        return res.status(400).json({ error: 'Utilisateur non existant' });
    const user = { user_id: profile[0].id, user_email: profile[0].email };
    const tokenExist = await googleTokenExist(user);
    if (!tokenExist)
        return res.status(400).json({ message: 'disconnected' });
    res.status(200).json({ message: 'connected' });
}
router.get('/components/calendar/status', verifyUserToken, getcalendarstatus);

module.exports = router;
