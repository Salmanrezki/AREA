/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** server
*/

const { startApi } = require('./API/api');

/*
 * Démarrer le serveur en appelant la fonction startApi.
 * @function startServer
 * @returns {void}
*/
function startServer() {
    startApi();
}

startServer();