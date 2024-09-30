/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** queriesfonction
*/

const queries = require('./queries');
const { query } = require('./database');
const bcrypt = require('bcrypt');

/**
 * Verifie si l'utilisateur existe dans la base de donnée en comparant l'email et le mot de passe.
 * @param {Object} user - Les informations de l'utilisateur à verifier: email et mot de passe
 */
const loginUser = async user => {
    const loginQuery = await query(queries.getProfile, [user.email]);
    if (loginQuery.length === 0) {
        return { error: 'Utilisateur non existant' };
    }
    const storedUser = loginQuery[0];
    const isPasswordValid = await bcrypt.compare(user.password, storedUser.password);
    if (!isPasswordValid) {
        return { error: 'Mot de passe incorrect' };
    }
    return { id: storedUser.id, email: storedUser.email };
};

/**
 * Insère un nouvel utilisateur dans la base de données.
 * @param {Object} user - Les informations de l'utilisateur à enregistrer: nom, prénom, email et mot de passe.
 */
const registerUser = async user => {
    // Vérifier si l'utilisateur existe déjà
    const userExists = await query(queries.registerCheck, [user.email]);
    if (userExists.length > 0) {
        return { error: 'Cet utilisateur existe déjà.' };
    }
    await query(queries.register, [user.name, user.email, user.password]);
    return {};
};

/**
 * Réccupère les informations de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const getProfile = async user => {
    const profile = await query(queries.getProfile, [user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
};

/**
 * Supprime le compte de l'utilisateur dans la DB.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const eraseAccount = async user => {
    const profile = await query(queries.eraseAccount, [user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Met à jour le mot de passe de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const updatePassword = async user => {
    const profile = await query(queries.updatePassword, [user.password, user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère le mot de passe de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const getUserPassword = async user => {
    const profile = await query(queries.getPassword, [user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    const storedUser = profile[0];
    const isPasswordValid = await bcrypt.compare(user.actualPassword, storedUser.password);
    console.log('isPasswordValid', isPasswordValid);
    console.log('user.actualPassword', user.actualPassword);
    console.log('storedUser.password', storedUser.password);
    if (!isPasswordValid) {
        return { error: 'Mot de passe incorrect' };
    }
    return profile;
}

/**
 * Met à jour le nom de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const updateName = async user => {
    const profile = await query(queries.updateName, [user.name, user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Met à jour l'email de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const updateEmail = async user => {
    const profile = await query(queries.updateEmail, [user.newEmail, user.email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

module.exports = {
    loginUser,
    registerUser,
    getProfile,
    eraseAccount,
    updatePassword,
    getUserPassword,
    updateName,
    updateEmail
};
