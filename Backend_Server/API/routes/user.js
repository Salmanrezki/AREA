/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les routes pour les utilisateurs
*/

const express = require('express');
const router = express.Router();
const { getProfile } = require('../../DB/script/queriesfonction');
const { updatePassword } = require('../../DB/script/queriesfonction');
const { getUserPassword } = require('../../DB/script/queriesfonction');
const { updateName } = require('../../DB/script/queriesfonction');
const { updateEmail } = require('../../DB/script/queriesfonction');
const { verifyUserToken } = require('../middleware/auth');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY;
const JWT_EXPIRATION = process.env.JWT_EXPIRATION;

/**
 * Récupère les informations du profil de l'utilisateur connecté.
 * @async
 * @function getUserProfile
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec les informations utilisateur ou une erreur.
 * @example
 * // Route protégée pour récupérer le profil utilisateur
 * router.get('/user', verifyUserToken, getUserProfile);
 */
async function getUserProfile(req, res) {
    const user = {
        email: req.user.email,
    };
    try {
        const userInfo = await getProfile(user);
        if (!userInfo || userInfo.error)
            return res.status(400).json({ message: userInfo.error });
        res.status(200).json({ message: 'Informations utilisateur récupérées avec succès.', userInfo });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}
router.get('/user', verifyUserToken, getUserProfile);

/**
 * Met à jour le mot de passe de l'utilisateur connecté.
 * @async
 * @function updateuserPassword
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'échec.
 * @example
 * // Route pour mettre à jour le mot de passe de l'utilisateur
 * router.post('/user/updatePassword', verifyUserToken, updateuserPassword);
 */
async function updateuserPassword(req, res) {
    const user = {
        email: req.user.email,
        password: req.body.Newpassword,
        actualPassword: req.body.actualpassword,
    };
    try {
        if (!user.password || !user.actualPassword)
            return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
        const getpassword = await getUserPassword(user);
        if (!getpassword || getpassword.error)
            return res.status(400).json({ message: getpassword.error });
        if (getpassword[0].password === user.password)
            return res.status(400).json({ message: 'Le nouveau mot de passe doit être différent de l\'ancien.' });
        if (user.password.length < 6)
            return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères.' });
        const userInfo = await updatePassword(user);
        if (!userInfo || userInfo.error)
            return res.status(400).json({ message: userInfo.error });
        res.status(200).json({ message: 'Mot de passe mis à jour avec succès.', userInfo });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}
router.post('/user/updatePassword', verifyUserToken, updateuserPassword);

/**
 * Met à jour le nom de l'utilisateur connecté.
 * @async
 * @function updateuserName
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'échec.
 * @example
 * // Route pour mettre à jour le nom de l'utilisateur
 * router.post('/user/updateName', verifyUserToken, updateuserName);
 */
async function updateuserName(req, res) {
    const user = {
        email: req.user.email,
        name: req.body.newName,
    };
    if (!user.name)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (user.name.length < 2)
        return res.status(400).json({ message: 'Le nom et le prénom doivent contenir au moins 2 caractères.' });
    if (user.name.length > 50)
        return res.status(400).json({ message: 'Le nom et le prénom ne doivent pas dépasser 50 caractères.' });
    try {
        const userInfo = await updateName(user);
        if (!userInfo || userInfo.error)
            return res.status(400).json({ message: userInfo.error });
        res.status(200).json({ message: 'Informations utilisateur récupérées avec succès.', userInfo });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}
router.post('/user/updateName', verifyUserToken, updateuserName);

/**
 * Met à jour l'email de l'utilisateur connecté.
 * @async
 * @function updateuserEmail
 * @param {Object} req - L'objet request d'Express, contenant les informations de l'utilisateur connecté.
 * @param {Object} res - L'objet response d'Express, utilisé pour envoyer la réponse au client.
 * @returns {Promise<void>} Renvoie une réponse HTTP avec un message de succès ou d'échec.
 * @example
 * // Route pour mettre à jour l'email de l'utilisateur
 * router.post('/user/updateEmail', verifyUserToken, updateuserEmail);
 */
async function updateuserEmail(req, res) {
    const user = {
        email: req.user.email,
        newEmail: req.body.newEmail,
    };
    if (!user.newEmail)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (!user.newEmail.includes('@'))
        return res.status(400).json({ message: 'Veuillez fournir une adresse email valide.' });
    if (user.newEmail.length > 50)
        return res.status(400).json({ message: 'L\'adresse email ne doit pas dépasser 50 caractères.' });
    try {
        const userInfo = await updateEmail(user);
        if (!userInfo || userInfo.error) {
            return res.status(400).json({ message: userInfo.error });
        }
        const token = jwt.sign({ email: user.newEmail }, SECRET_KEY, { expiresIn: JWT_EXPIRATION });
        res.status(200).json({ message: 'Mise a jour de l\'email', token });
    } catch (error) {
        res.status(500).json({ message: 'Erreur interne du serveur.' });
    }
}
router.post('/user/updateEmail', verifyUserToken, updateuserEmail);

module.exports = router;
