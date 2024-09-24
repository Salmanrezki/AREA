/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** routes
*/

const express = require('express');
const router = express.Router();

/**
 * Route protégée accessible uniquement avec un token valide.
 * @route GET /protected
 * @returns {Object} Renvoie un message JSON avec le type d'application qui accède à la route.
 */
router.get('/protected', (req, res) => {
    res.status(200).json({ message: `Accès autorisé à la route protégée pour l'application ${req.appType}` });
});

module.exports = router; // Exporter le routeur
