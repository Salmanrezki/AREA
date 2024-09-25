/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** database
*/

const mysql = require('mysql2');
const { promisify } = require('util');
const queries = require('./queries');
const crypto = require('crypto');

// Configurer la connexion à la base de données
const connection = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    port: process.env.DATABASE_PORT,
});

const query = promisify(connection.query).bind(connection);

/**
 * Insère un token dans la base de données.
 * @param {string} appType - Type d'application (mobile ou web).
 * @param {string} token - Le token à stocker.
 */
async function insertToken(appType, token) {
    await query(queries.insertToken, [appType, token]);
}

/**
 * Récupère le token d'une application depuis la base de données.
 * @param {string} appType - Type d'application (mobile ou web).
 * @returns {string|null} - Le token, ou null s'il n'existe pas.
 */
async function getToken(appType) {
    const results = await query(queries.getToken, [appType]);
    return results.length > 0 ? results[0].token : null;
}

/**
 * Ferme la connexion à la base de données.
 */
function closeConnection() {
    connection.end();
}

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

module.exports = { closeConnection, query, handleTokens };
