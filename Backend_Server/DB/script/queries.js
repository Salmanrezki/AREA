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
};

module.exports = queries;
