/**
 * Requêtes SQL pour la base de donnée mysql.
 */
const queries = {
    insertToken: 'INSERT INTO tokens (app_type, token) VALUES (?, ?)',
    getToken: 'SELECT token FROM tokens WHERE app_type = ? LIMIT 1',
};

module.exports = queries;
