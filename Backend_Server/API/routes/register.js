/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour enregistrer un nouvel utilisateur
*/

const express = require('express');
const router = express.Router();
const { registerUser } = require('../../DB/script/queriesfonction');
const { verifyToken } = require('../middleware/auth');

/**
 * Enregistre un nouvel utilisateur.
 *
 * @async
 * @function registerNewUser
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'erreur.
 * @example
 * // Route pour enregistrer un nouvel utilisateur
 * router.get('/register', verifyToken, registerNewUser);
 * @example
 * // Renvoie une réponse HTTP avec un message de succès ou d'erreur
 * res.status(200).json({ message: `Utilisateur ${user.name} enregistré avec succès.` });
 * @example
 * // Renvoie une réponse HTTP avec un message d'erreur
 * res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
 * @example
 * // Renvoie une réponse HTTP avec un message d'erreur
 * res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
 */
async function registerNewUser(req, res) {
    const user = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    };
    if (!user.name || !user.email || !user.password)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (user.password.length < 6)
        return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
    if (!user.email.includes('@'))
        return res.status(400).json({ message: 'Veuillez fournir une adresse email valide.' });
    if (user.name.length < 2)
        return res.status(400).json({ message: 'Le nom et le prénom doivent contenir au moins 2 caractères.' });
    if (user.name.length > 50)
        return res.status(400).json({ message: 'Le nom et le prénom ne doivent pas dépasser 50 caractères.' });
    if (user.email.length > 50)
        return res.status(400).json({ message: 'L\'adresse email ne doit pas dépasser 50 caractères.' });
    try {
        const result = await registerUser(user);
        if (result && result.error)
            return res.status(400).json({ message: result.error });
        res.status(200).json({ message: `Utilisateur ${user.name} enregistré avec succès.` });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}
router.post('/register', registerNewUser);

module.exports = router;
