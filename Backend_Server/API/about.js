/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** about
*/

const express = require('express');
const router = express.Router();
const os = require('os');
const { getActions } = require('../DB/script/queriesfonction');

/**
 * Retrieves the local IP address of the machine running the application.
 * @returns {string} The local IP address. If no external IP address is found, '127.0.0.1' is returned.
 */
function getLocalIpAddress() {
    const networkInterfaces = os.networkInterfaces();
    let selectedIp = '127.0.0.1';
    for (const interfaceName in networkInterfaces) {
        const interfaces = networkInterfaces[interfaceName];
        for (const iface of interfaces) {
            if (iface.family === 'IPv4' && !iface.internal) {
                if (iface.address.startsWith('10.17.'))
                    return iface.address;
                if (iface.address.startsWith('192.168.'))
                    selectedIp = iface.address;
            }
        }
    }
    return selectedIp;
}

/**
 * This function retrieves information about the server and its services.
 * @param {Object} req - The request object from Express.
 * @param {Object} res - The response object from Express.
 * @returns {void}
 * @async
 */
async function about(req, res) {
    const ipAddress = getLocalIpAddress();
    const currentTime = Math.floor(Date.now() / 1000);
    const getaction = await getActions();
    const services = {};

    getaction.forEach(action => {
        const serviceName = action.component;
        if (!services[serviceName]) {
            services[serviceName] = {
                name: serviceName,
                action: [],
                reaction: []
            };
        }
        if (action.type === 'action') {
            services[serviceName].action.push({
                name: action.name,
                description: action.description,
                paramétre: action.params
            });
        } else if (action.type === 'reaction') {
            services[serviceName].reaction.push({
                name: action.name,
                description: action.description,
                paramétre: action.params
            });
        }
    });
    const servicesArray = Object.values(services);

    res.status(200).json({
        clients: { host: ipAddress },
        server: {
            current_time: currentTime,
            services: servicesArray
        }
    });
}
router.get('/about.json', about);

module.exports = router;
