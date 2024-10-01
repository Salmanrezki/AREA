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

/**
 * Middleware pour autoriser les requêtes CORS.
 */
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Authorization', 'Content-Type'],
}));

app.use(express.json());

const routes = [
    './routes/login',
    './routes/register',
    './routes/user',
    './routes/eraseAccount',
].map(require);

routes.forEach(route => app.use('/', route));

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
        // console.log('Tokens actuels :', tokens);
    });
}

module.exports = { startApi };
