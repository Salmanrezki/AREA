/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour envoyer et vérifier les emails du composant Gmail
*/

const { google } = require('googleapis');
const { getGoogleToken } = require('../../DB/script/queriesfonction');
const nodemailer = require('nodemailer');
const MailComposer = require('nodemailer/lib/mail-composer');

/**
 * Envoie un email à un destinataire.
 * @async
 * @function sendMail
 * @param {String} email - L'email de l'utilisateur.
 * @param {String} to - L'adresse email du destinataire.
 * @param {String} subject - Le sujet du mail.
 * @param {String} body - Le contenu du mail.
 * @returns {Promise<Boolean>} Renvoie true si l'email a été envoyé, sinon false.
 * @example
 * // Envoie un email
 * await sendMail(email, to, subject, body);
 * @example
 * // Renvoie true si l'email a été envoyé, sinon false
 * return true;
 */
async function sendMail(email, to, subject, body) {
    const user = { user_email: email };
    const token = await getGoogleToken(user);
    if (!token || token.error)
        return false;
    const client_id = token[0].client_id;
    const client_secret = token[0].client_secret;
    const redirect_uris = token[0].redirect_uris;
    const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris);
    auth.setCredentials(token[0]);
    const mailOptions = {
        from: email,
        to: to,
        subject: subject,
        text: body,
    };
    const mailComposer = new MailComposer(mailOptions);
    const rawMessage = await new Promise((resolve, reject) => {
        mailComposer.compile().build((err, message) => {
            if (err) {
                reject(err);
            } else {
                resolve(message);
            }
        });
    });
    const encodedMessage = Buffer.from(rawMessage)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    const gmail = google.gmail({ version: 'v1', auth });
    const res = await gmail.users.messages.send({
        userId: 'me',
        requestBody: {
            raw: encodedMessage,
        },
    });
    if (res.status === 200)
        return true;
    else
        return false;
}

/**
  * Vérifie si l'utilisateur a reçu de nouveaux emails.
  * Tant que le mail n'a pas été lu, il sera considéré comme nouveau.
  * @async
  * @function checkNewEmails
  * @param {String} email - L'email de l'utilisateur, recupérer du token.
  * @returns {Promise<Boolean>} Renvoie true si l'utilisateur a reçu de nouveaux emails, sinon false.
  * @example
  * // Vérifie si l'utilisateur a reçu de nouveaux emails
  * await checkNewEmails(email);
  * @example
  * // Renvoie true si l'utilisateur a reçu de nouveaux emails, sinon false
  * return true;
  */
async function checkNewEmails(email) {
    const user = { user_email: email };
    const token = await getGoogleToken(user);
    if (!token || token.error) {
        return false;
    }
    const client_id = token[0].client_id;
    const client_secret = token[0].client_secret;
    const redirect_uris = token[0].redirect_uris;
    const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris);
    auth.setCredentials(token[0]);
    const gmail = google.gmail({ version: 'v1', auth });
    const res = await gmail.users.messages.list({
        userId: 'me',
        maxResults: 5,
        q: 'in:inbox'
    });
    const messages = res.data.messages || [];
    for (const message of messages) {
        const msg = await gmail.users.messages.get({ userId: 'me', id: message.id });
        const subject = msg.data.payload.headers.find(header => header.name === 'Subject').value;
        const labels = msg.data.labelIds || [];
        if (labels.includes('IMPORTANT')) {
            console.log('New email:', subject);
            return true;
        }
    }
    return false;
}

module.exports = { checkNewEmails, sendMail };
