/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour Timer
*/

const { setTimerFonction } = require('../../DB/script/queriesfonction');
const { getTimerFonction } = require('../../DB/script/queriesfonction');
const { deleteTimerFonction } = require('../../DB/script/queriesfonction');

/**
 * Cette fonction vérifie si l'heure actuelle (dans le fuseau horaire de Paris) correspond à l'heure
 * et la minute fournies, et si la seconde actuelle est dans une fenêtre de déclenchement spécifiée.
 *
 * @param {number} hour - L'heure à comparer avec l'heure actuelle.
 * @param {number} minute - La minute à comparer avec l'heure actuelle.
 *
 * @returns {boolean} - Renvoie true si l'heure actuelle correspond à l'heure et à la minute fournies,
 * et que la seconde actuelle est dans la fenêtre de déclenchement. Sinon, renvoie false.
 */
function triggerAtSpecificTime(hour, minute) {
    if (!hour || !minute)
        return false;
    const triggerWindow = 4;
    const now = new Date();
    const localHour = new Intl.DateTimeFormat('fr-FR', {
        hour: 'numeric',
        hour12: false,
        timeZone: 'Europe/Paris'
    }).format(now);
    const localMinute = new Intl.DateTimeFormat('fr-FR', {
        minute: 'numeric',
        timeZone: 'Europe/Paris'
    }).format(now);
    const localSecond = now.getSeconds();
    if (
        parseInt(localHour) === parseInt(hour) &&
        parseInt(localMinute) === parseInt(minute) &&
        localSecond <= triggerWindow
    ) {
        return true;
    }
    return false;
}

/**
 * Cette fonction déclenche une action toutes les X minutes pour un utilisateur spécifique, en prenant en compte l'heure actuelle à Paris.
 * Elle vérifie si l'heure actuelle correspond à l'intervalle fourni et si la seconde actuelle est dans une fenêtre de déclenchement spécifiée.
 * Si les conditions sont remplies, elle met à jour l'heure du dernier déclenchement dans la base de données et renvoie true. Sinon, elle renvoie false.
 *
 * @param {string} user_email - L'adresse email de l'utilisateur pour lequel l'action doit être déclenchée.
 * @param {number} intervalMinutes - L'intervalle en minutes auquel l'action doit être déclenchée.
 *
 * @returns {Promise<boolean>} - Une promesse qui se résout à true si l'action a été déclenchée, et à false sinon.
 */
async function triggerEveryXMinutes(user_email, intervalMinutes) {
    if (!user_email || !intervalMinutes)
        return false;
    const triggerWindow = 4;
    const now = new Date();
    const currentTime = now.getTime();
    const triggerInterval = intervalMinutes * 60000;
    const action = { user_email: user_email };
    let lastTriggerTime = await getTimerFonction(action);
    if (!lastTriggerTime)
        lastTriggerTime = { lastTriggerTime: null };
    if (!lastTriggerTime.lastTriggerTime || currentTime - lastTriggerTime.lastTriggerTime >= triggerInterval) {
        if (now.getSeconds() <= triggerWindow) {
            const timer = {
                user_email: user_email,
                lastTriggerTime: currentTime
            };
            await setTimerFonction(timer);
            return true;
        }
    }
    return false;
}

/**
 * Cette fonction vérifie si la date et l'heure actuelles à Paris correspondent à une date et une heure spécifiques,
 * en prenant en compte une plage de temps autour de la date et de l'heure cibles.
 *
 * @param {number} year - L'année de la date cible.
 * @param {number} month - Le mois de la date cible (1 pour janvier).
 * @param {number} day - Le jour de la date cible.
 * @param {number} hour - L'heure de l'heure cible.
 * @param {number} minute - La minute de l'heure cible.
 * @param {number} second - La seconde de l'heure cible.
 *
 * @returns {boolean} - Renvoie true si la date et l'heure actuelles à Paris se trouvent dans la fenêtre de déclenchement
 * autour de la date et de l'heure cibles. Sinon, renvoie false.
 */
function triggerAtSpecificDate(year, month, day, hour, minute, second) {
    if (!year || !month || !day || !hour || !minute || !second)
        return false;
    const triggerWindow = 4;
    const halfWindow = triggerWindow / 2 * 1000;
    const now = new Date();
    const parisTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Paris" }));
    const targetDate = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
    const timeUntilEvent = targetDate - parisTime;

    if (Math.abs(timeUntilEvent) <= halfWindow) {
        return true;
    }
    return false;
}

module.exports = {
    triggerAtSpecificTime,
    triggerEveryXMinutes,
    triggerAtSpecificDate
}
