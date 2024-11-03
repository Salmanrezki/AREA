/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les informations pour démarrer l'API
*/
const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const list_action = require('./actions.json');
const { setActions } = require('../DB/script/queriesfonction');
const { ActionExist } = require('../DB/script/queriesfonction');
const { makeActionReaction } = require('./action_reaction/exec_action_reaction');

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
    './about',
    './routes/login',
    './routes/register',
    './routes/user',
    './routes/eraseAccount',
    './routes_components/components',
    './routes_components/gmail',
    './routes_components/calendar',
    './routes_components/discord',
    './routes_components/timer',
    './routes_components/spotify',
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
    if (!list_action)
        return;
    for (let i = 0; i < list_action.length; i++) {
        const res = await ActionExist(list_action[i]);
        if (res === true)
            continue;
        if (!list_action[i].type || !list_action[i].component || !list_action[i].name || !list_action[i].action || !list_action[i].params) {
            console.error('Erreur lors de l\'ajout des actions. Vérifiez que les actions sont bien formatées. action n°:', i);
            continue;
        }
        list_action[i].params = JSON.stringify(list_action[i].params);
        await setActions(list_action[i]);
    }
}

/**
 * Démarre l'API sur le port spécifié.
 * @function startApi
 * @returns {void}
 * @example
 * // Démarrer l'API sur le port 8080 par default
 * startApi();
 */
function startApi() {
    let API_PORT = process.env.API_PORT;
    let IP_SERVER = process.env.IP_SERVER;
    if (!API_PORT)
        API_PORT = 8080;
    if (!IP_SERVER)
        IP_SERVER = 'localhost';
    app.listen(API_PORT, async () => {
        console.log(`API démarrée sur le port ${API_PORT} et l'IP http://${IP_SERVER}:${API_PORT}`);
        await setaction();
        setInterval(async () => {
            try {
                await makeActionReaction();
            } catch (error) {
                console.error('Erreur lors de l\'exécution de makeActionReaction:', error);
            }
        }, 5000);
    });
}

module.exports = { startApi };
