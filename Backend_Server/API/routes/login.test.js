const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const loginRouter = require('./login');  // Le fichier contenant votre route login
const { loginUser } = require('../../DB/script/queriesfonction');  // Mock de la fonction DB
const { verifyToken } = require('../middleware/auth');  // Mock du middleware

jest.mock('../../DB/script/queriesfonction');
jest.mock('../middleware/auth');

const app = express();
app.use(express.json());
app.use('/auth', loginRouter);

describe('POST /login', () => {
  // Mock du middleware pour qu'il passe automatiquement
  beforeEach(() => {
    verifyToken.mockImplementation((req, res, next) => next());
  });

  test('should return 400 if email or password is missing', async () => {
    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: '', password: 'password' });

    expect(response.status).toBe(400); // 400 pour Bad Request
    expect(response.body.message).toBe('Veuillez fournir toutes les informations nécessaires.');
  });

  test('should return 400 if password is less than 6 characters', async () => {
    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: 'test@example.com', password: 'short' });

    expect(response.status).toBe(400); // 400 pour Bad Request
    expect(response.body.message).toBe('Le mot de passe doit contenir au moins 6 caractères.');
  });

  test('should return 400 if email is invalid', async () => {
    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: 'invalidemail', password: 'password123' });

    expect(response.status).toBe(400); // 400 pour Bad Request
    expect(response.body.message).toBe('Veuillez fournir une adresse email valide.');
  });

  test('should return 200 and a token if login is successful', async () => {
    loginUser.mockResolvedValue({ id: 1, email: 'test@example.com' });

    const token = jwt.sign({ email: 'test@example.com' }, process.env.SECRET_KEY, { expiresIn: process.env.JWT_EXPIRATION });

    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(200); // 200 pour Success
    expect(response.body.message).toBe(`Connexion réussie pour test@example.com.`);
    expect(response.body.token).toBeDefined();
  });

  test('should return 400 if loginUser returns an error', async () => {
    // Simuler une erreur de loginUser
    loginUser.mockResolvedValue({ error: 'Invalid credentials' });

    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: 'test@example.com', password: 'wrongpassword' });

    expect(response.status).toBe(400); // 400 pour Bad Request
    expect(response.body.message).toBe('Invalid credentials');
  });

  test('should return 500 if there is a server error', async () => {
    // Simuler une exception dans loginUser
    loginUser.mockRejectedValue(new Error('Database error'));

    const response = await request(app)
      .post('/auth/login') // Notez que vous devez appeler la bonne route ici
      .send({ email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(500); // 500 pour Internal Server Error
    expect(response.body.message).toBe('Erreur interne du serveur.');
  });
});
