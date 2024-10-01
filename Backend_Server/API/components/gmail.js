/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** gmail
*/

const express = require('express');
const router = express.Router();
const { google } = require('googleapis');
const { googleAddTokenDB } = require('../../DB/script/queriesfonction');
const { getActionFromComponent } = require('../../DB/script/queriesfonction');

const SCOPES = [
    'https://www.googleapis.com/auth/gmail.readonly',
    'https://www.googleapis.com/auth/calendar.events'
];

// token.json
// {"access_token":"ya29.a0AcM612wpgzECZ9skeC-fXZ6rvG82yXTWIYLwvrXiY3KVn9d1PyjVQ1YhSSG25CQ8cJra8D_WQovzaXwkS2rPn3veIXgRhM0nlqFbQk26vRmR4CEeH3ReEZSerdOK1ZGSqLIX9KokazFZmN7_vT2qoIJ3McvIQaiie8q48C9zaCgYKAdgSARMSFQHGX2Mi7Rc7nH3nUrhqamBs4QYZlw0175","refresh_token":"1//03QRXNAB5s_7ZCgYIARAAGAMSNwF-L9IrAVmcVIKNN3d8jIFgYmdKQSY_-GNoU9OzdTObBjd2fUlTjECOPeVg2fRSVt6II7ipGxc","scope":"https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/gmail.readonly","token_type":"Bearer","expiry_date":1727096308319}

// credentials.json
// {
//     "installed":
//     {
//         "client_id":"1052613902930-imbaod2evqvckj9j2lte9idlv4lcjs66.apps.googleusercontent.com",
//         "project_id":"area-436507",
//         "auth_uri":"https://accounts.google.com/o/oauth2/auth",
//         "token_uri":"https://oauth2.googleapis.com/token",
//         "auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs",
//         "client_secret":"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",
//         "redirect_uris":["http://localhost:3000/oauth2callback"]
//     }
// }

async function addtokenkDB() {

}

/**
 * Connecte l'utilisateur à son compte Google.
 * @async
 * @function connectionGoogle
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec l'URL de connexion Google.
 * @example
 * // Route pour connecter l'utilisateur à son compte Google
 * router.post('/components/gmail/connect', connectionGoogle);
 * // Renvoie une réponse HTTP avec l'URL de connexion Google
 * res.status(200).json({ authUrl });
 * @example
 * // Requête HTTP POST vers la route /components/gmail/connect
 * const response = await fetch('/components/gmail/connect', {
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
    };

    const { client_id, client_secret, redirect_uris } = credentials;
    const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);
    const authUrl = oAuth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES,
    });
    res.status(200).json({ authUrl });
}
router.post('/components/gmail/connect', connectionGoogle);

/**
 * Récupère la liste des composants Gmail disponibles.
 * @async
 * @function getGmailComponents
 * @param {Object} req - L'objet request d'Express, contenant les informations de la requête.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec la liste des composants Gmail disponibles.
 * @example
 * // Route pour récupérer la liste des composants Gmail
 * router.get('/components/gmail', getGmailComponents);
 */
async function getGmailComponents(req, res) {
    const action = { component: "gmail" };
    const actionList = await getActionFromComponent(action);
    res.status(200).json(actionList);
}
router.get('/components/gmail', getGmailComponents);

module.exports = router;