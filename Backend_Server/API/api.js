/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** api
*/
const express = require('express');
const { handleTokens } = require('../DB/script/database');
const app = express();
require('dotenv').config();
const API_PORT = process.env.API_PORT;
const cors = require('cors');
const list_action = require('./components/actions.json');
const { setActions } = require('../DB/script/queriesfonction');
const { Actionexist } = require('../DB/script/queriesfonction');

/**
 * Middleware pour autoriser les requêtes CORS.
 */
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Authorization', 'Content-Type'],
}));

app.use(express.json());

/**
 * Tableau des routes à utiliser.
 * @type {Array}
 */
const routes = [
    './routes/login',
    './routes/register',
    './routes/user',
    './routes/eraseAccount',
    './components/components',
    './components/gmail',
    './components/discord',
    './action_reaction/action_reaction',
].map(require);

routes.forEach(route => app.use('/', route));

/**
 * Vérifie si l'action existe dans la base de données, sinon l'ajoute.
 * @async
 * @function setaction
 * @returns {Promise<void>}
 * @example
 * // Vérifie si l'action existe dans la base de données, sinon l'ajoute
 * setaction();
 */
async function setaction() {
    for (let i = 0; i < list_action.length; i++) {
        const res = await Actionexist(list_action[i]);
        if (res === false) {
            await setActions(list_action[i]);
        }
    }
}

/**
 * Démarre l'API sur le port spécifié.
 * @function startApi
 * @returns {void}
 * @example
 * // Démarrer l'API sur le port 3000
 * startApi();
 */
function startApi() {
    app.listen(API_PORT, async () => {
        console.log(`API démarrée sur le port ${API_PORT} et l'IP http://localhost:${API_PORT}`);
        const tokens = await handleTokens();
        await setaction();
        // console.log('Tokens actuels :', tokens);
    });
}

module.exports = { startApi };
