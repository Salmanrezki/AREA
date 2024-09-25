/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** login
*/

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { loginUser } = require('../../DB/script/queriesfonction');
const { verifyToken } = require('../middleware/auth');
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY;
const JWT_EXPIRATION = process.env.JWT_EXPIRATION;

/**
 * Route pour l'authentification de l'utilisateur.
 * @route GET /login
 */
router.get('/login', verifyToken, async (req, res) => {
    const user = {
        email: req.query.email,
        password: req.query.password
    };

    // Vérifier si toutes les informations sont présentes
    if (!user.email || !user.password)
        return res.status(400).json({ message: 'Veuillez fournir toutes les informations nécessaires.' });
    if (user.password.length < 6)
        return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
    if (!user.email.includes('@'))
        return res.status(400).json({ message: 'Veuillez fournir une adresse email valide.' });

    const result = await loginUser(user);
    if (result && result.error)
        return res.status(400).json({ message: result.error });

    // Si la connexion réussit, générer un token JWT
    const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: JWT_EXPIRATION });
    // Envoyer le token au frontend
    res.status(200).json({ message: `Connexion réussie pour ${user.email}.`, token });
});

module.exports = router;
