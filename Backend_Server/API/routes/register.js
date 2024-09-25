/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** register
*/

const express = require('express');
const router = express.Router();
const { registerUser } = require('../../DB/script/queriesfonction');
const { verifyToken } = require('../middleware/auth');

/**
 * Route pour enregistrer un nouvel utilisateur.
 * @route GET /register
 * @returns {Object} Renvoie un message JSON indiquant le succès ou l'échec de l'enregistrement.
 */
router.get('/register', verifyToken, async (req, res) => {
    const user = {
        name: req.query.name,
        email: req.query.email,
        password: req.query.password
    };

    // Vérifier si toutes les informations sont présentes
    if (!user.name || !user.email || !user.password)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (user.password.length < 6)
        return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
    if (!user.email.includes('@'))
        return res.status(400).json({ message: 'Veuillez fournir une adresse email valide.' });
    if (user.name.length < 2)
        return res.status(400).json({ message: 'Le nom et le prénom doivent contenir au moins 2 caractères.' });
    // Attendre le résultat de registerUser
    const result = await registerUser(user);
    if (result && result.error)
        return res.status(400).json({ message: result.error });
    res.status(200).json({ message: `Utilisateur ${user.name} enregistré avec succès.` });
});

module.exports = router;
