/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** database
*/

const mysql = require('mysql2');
const { promisify } = require('util');
const queries = require('./queries');

// Configurer la connexion à la base de données
const connection = mysql.createConnection({
    host: process.env.DATABASE_HOST, // Change ici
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

module.exports = { insertToken, getToken, closeConnection };
