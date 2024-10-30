/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour les requêtes à la base de données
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

/**
 * Insère le token google dans la base de données.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 * Besoin de:
 * - user_id
 * - user_email
 * - access_token
 * - refresh_token
 * - scope
 * - token_type
 * - expiry_date
 */
const googleAddTokenDB = async user => {
    const profile = await query(queries.googleAddTokenDB, [user.user_id, user.user_email, user.access_token, user.refresh_token, user.scope, user.token_type, user.expiry_date, user.client_id, user.client_secret, user.redirect_uris]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Verifie si le token google existe dans la base de donnée.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 * Besoin de:
 * - user_id
 */
const googleTokenExist = async user => {
    const profile = await query(queries.googleTokenExist, [user.user_id]);
    return profile.length !== 0;
}

/**
  * Supprime le token google de l'utilisateur.
  * @param {Object} user - Les informations de l'utilisateur necessaire : email
  * Besoin de:
  * - user_id
  */
const deleteGoogleToken = async user => {
    const profile = await query(queries.deleteGoogleToken, [user.user_id]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère le token google de l'utilisateur.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 * Besoin de:
 * - user_email
 */
const getGoogleToken = async user => {
    const profile = await query(queries.getGoogleToken, [user.user_email]);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère la liste des actions.
 * @param {Object} user - Les informations de l'utilisateur necessaire : email
 */
const getActions = async action => {
    const profile = await query(queries.getActions);
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère l'action en fonction de son id.
 * @param {Object} action - Les informations de l'action necessaire : id
 */
const getActionFromId = async action => {
    const profile = await query(queries.getActionFromId, [action.id])
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère l'action en fonction de son composant.
 * @param {Object} action - Les informations de l'action necessaire : component
 */
const getActionFromComponent = async action => {
    const profile = await query(queries.getActionFromComponent, [action.component])
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Récupère l'action en fonction de son nom.
 * @param {Object} action - Les informations de l'action necessaire : name
 */
const getActionFromName = async action => {
    const profile = await query(queries.getActionFromName, [action.name])
    if (profile.length === 0)
        return { error: 'Utilisateur non existant' };
    return profile;
}

/**
 * Insère une nouvelle action dans la base de données.
 * @param {Object} action - Les informations de l'action necessaire : component, name, action
 */
const setActions = async action => {
    const profile = await query(queries.setActions, [action.type, action.component, action.name,  action.description, action.action, action.params])
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Met à jour les actions.
 * @param {Object} action - Les informations de l'action necessaire : component, name, action, id
 */
const updateActions = async action => {
    const profile = await query(queries.updateActions, [action.component, action.name, action.action, action.id])
    if (profile.length === 0)
        return { error: 'Action non existante' };
    return profile;
}

/**
 * Verifie si l'action existe dans la base de donnée.
 * @param {Object} action - Les informations de l'action necessaire : component, name
 */
const ActionExist = async action => {
    const profile = await query(queries.Actionexist, [action.component, action.name])
    return profile.length !== 0;
}

/**
 * Insère une nouvelle actionReaction dans la base de données.
 * @param {Object} action - Les informations de l'actionReaction necessaire : user_id, user_mail, name, assignments, links
 */
const setActionReaction = async action => {
    const profile = await query(queries.setActionReaction, [action.enable, action.user_id, action.user_email, action.name, action.assignments, action.links]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Récupère l'actionReaction en fonction de l'action.
 * @param {Object} action - Les informations de l'actionReaction necessaire : user_id
 */
const getActionReaction = async action => {
    const profile = await query(queries.getActionReaction, [action.user_id, action.name]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Récupère toutes les actionsReaction de l'utilisateur.
 * @param {Object} action - Les informations de l'actionReaction necessaire : user_id
 */
const getAllActionReaction = async action => {
    const profile = await query(queries.getAllActionReaction, [action.user_id]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}


const enableActionReaction = async action => {
    const profile = await query(queries.enableActionReaction, [true, action.user_id, action.name]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

const disableActionReaction = async action => {
    const profile = await query(queries.disableActionReaction, [false, action.user_id, action.name]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Supprime l'actionReaction dans la base de données.
 * @param {Object} action - Les informations de l'actionReaction necessaire : user_id, name
 */
const removeActionReaction = async action => {
    const profile = await query(queries.removeActionReaction, [action.user_id, action.name]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Récupère toutes les actionsReaction de la base de données.
 */
const getActionReactionForServer = async () => {
    const profile = await query(queries.getActionReactionForServer);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Récupère tous les tokens Spotify de la base de données.
 * @returns
 * - {Array} Liste des tokens Spotify
 */
const getAllSpotifyToken = async () => {
    const profile = await query(queries.getAllSpotifyToken);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * Récupère le tokens Spotify de la base de données a partir de son Id.
 * @returns
 * - {Array} détails du token Spotify
 */
const getSpotifyTokenID = async action => {
    const profile = await query(queries.getSpotifyTokenID, [action.ID]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * Récupère le tokens Spotify de la base de données a partir de l'Id de l'utilisateur.
 * @returns
 * - {Array} détails du token Spotify
 */
const getSpotifyTokenUserID = async action => {
    const profile = await query(queries.getSpotifyTokenUserID, [action.UserID]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * Récupère le tokens Spotify de la base de données a partir de l'Email de l'utilisateur.
 * @returns
 * - {Array} détails du token Spotify
 */
const getSpotifyTokenUserEmail = async action => {
    const profile = await query(queries.getSpotifyTokenUserEmail, [action.UserEmail]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * Ajoute un token Spotify dans la base de données.
 * @returns
 * - {Array} détails du token Spotify
 */
const setSpotifyToken = async action => {
    const profile = await query(queries.setSpotifyToken, [action.UserId, action.UserEmail, action.access_token, action.refresh_token, action.client_id, action.client_secret]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Supprime un token Spotify dans la base de données.
 * @returns
 * - {Array} détails du token Spotify
 */
const deleteSpotifyToken = async action => {
    const profile = await query(queries.deleteSpotifyToken, [action.UserId]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Verfie si un token Spotify existe dans la base de données.
 * @returns
 * - {Array} détails du token Spotify
 */
const SpotifyTokenExist = async user => {
    const profile = await query(queries.getSpotifyTokenUserID, [user.UserId]);
    return profile.length !== 0;
}

/**
 * recupére les tokens discord dans la base de données.
 * @returns
 * - {Array} détails du token discord
 */
const getAllDiscordToken = async () => {
    const profile = await query(queries.getAllDiscordToken);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * recupére le tokens discord dans la base de données garce a sont ID.
 * @returns
 * - {Array} détails du token discord
 */
const getDiscordTokenID = async action => {
    const profile = await query(queries.getDiscordTokenID, [action.Id]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * recupére le tokens discord dans la base de données garce a l'userID.
 * @returns
 * - {Array} détails du token discord
 */
const getDiscordTokenUserID = async action => {
    const profile = await query(queries.getDiscordTokenUserID, [action.UserId]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}

/**
 * recupére le tokens discord dans la base de données garce a l'userEmail.
 * @returns
 * - {Array} détails du token discord
 */
const getDiscordTokenUserEmail = async action => {
    const profile = await query(queries.getDiscordTokenUserEmail, [action.UserEmail]);
    if (profile.length === 0)
        return { error: 'Token non trouvé' };
    return profile;
}


/**
 * ajoute un tokens discord dans la base de données.
 * @returns
 * - {Array} détails de la requete
 */
const setDiscordToken = async action => {
    const profile = await query(queries.setDiscordToken, [action.UserId, action.UserEmail, action.webhook]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * suprime le tokens discord dans la base de données garce a l'userID.
 * @returns
 * - {Array} détails du token discord
 */
const deleteDiscordToken = async action => {
    const profile = await query(queries.deleteDiscordToken, [action.UserId]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Verifie si le token discord existe dans la base de données
 * @returns
 * - {Array} détails du token discord
 */
const DiscordTokenExist = async user => {
    const profile = await query(queries.getDiscordTokenUserID, [user.UserId]);
    return profile.length !== 0;
}

/**
 * Ajoute les infos du timer dans la base de données.
 * @returns
 * - {Array} détails du Timer
 */
const setTimerFonction = async action => {
    const profile = await query(queries.setTimerFonction, [action.user_email, action.lastTriggerTime]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Récupére les infos du timer dans la base de données grace a l'userEmail.
 * @returns
 * - {Array} détails du Timer
 */
const getTimerFonction = async action => {
    const profile = await query(queries.getTimerFonction, [action.user_email]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
    return profile;
}

/**
 * Supprime les infos du timer dans la base de données.
 * @returns
 * - {Array} détails du Timer
 */
const deleteTimerFonction = async action => {
    const profile = await query(queries.deleteTimerFonction, [action.user_email]);
    if (profile.length === 0)
        return { error: 'Action impossible' };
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
    updateEmail,
    googleAddTokenDB,
    getActions,
    getActionFromId,
    getActionFromComponent,
    getActionFromName,
    setActions,
    updateActions,
    ActionExist,
    googleTokenExist,
    setActionReaction,
    getActionReaction,
    removeActionReaction,
    getAllActionReaction,
    getActionReactionForServer,
    getGoogleToken,
    deleteGoogleToken,
    enableActionReaction,
    disableActionReaction,
    getAllSpotifyToken,
    getSpotifyTokenID,
    getSpotifyTokenUserID,
    getSpotifyTokenUserEmail,
    setSpotifyToken,
    deleteSpotifyToken,
    SpotifyTokenExist,
    getAllDiscordToken,
    getDiscordTokenID,
    getDiscordTokenUserID,
    getDiscordTokenUserEmail,
    setDiscordToken,
    deleteDiscordToken,
    DiscordTokenExist,
    setTimerFonction,
    getTimerFonction,
    deleteTimerFonction
};
