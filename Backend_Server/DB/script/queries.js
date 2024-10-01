/**
 * Requêtes SQL pour la base de donnée mysql.
 */
const queries = {
    insertToken: 'INSERT INTO tokens (app_type, token) VALUES (?, ?)',
    getToken: 'SELECT token FROM tokens WHERE app_type = ? LIMIT 1',
    register: 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    registerCheck: 'SELECT * FROM users WHERE email = ?',
    login: 'SELECT * FROM users WHERE email = ? AND password = ?',
    getProfile: 'SELECT * FROM users WHERE email = ?',
    getPassword: 'SELECT password FROM users WHERE email = ?',
    eraseAccount: 'DELETE FROM users WHERE email = ?',
    updatePassword: 'UPDATE users SET password = ? WHERE email = ?',
    updateEmail: 'UPDATE users SET email = ? WHERE email = ?',
    updateName: 'UPDATE users SET name = ? WHERE email = ?',
    googleAddTokenDB: 'INSERT INTO googleToken (user_id, user_email, access_token, refresh_token, scope, token_type, expiry_date) VALUES (?, ?, ?, ?, ?, ?, ?)',
    getActions: 'SELECT * FROM actions',
    getActionFromId: 'SELECT * FROM actions WHERE id = ?',
    getActionFromComponent: 'SELECT * FROM actions WHERE component = ?',
    getActionFromName: 'SELECT * FROM actions WHERE name = ?',
    Actionexist: 'SELECT * FROM actions WHERE component = ? AND name = ?',
    setActions: 'INSERT INTO actions (component, name, action) VALUES (?, ?, ?)',
    updateActions: 'UPDATE actions SET component = ?, name = ?, action = ? WHERE id = ?',
};

module.exports = queries;
