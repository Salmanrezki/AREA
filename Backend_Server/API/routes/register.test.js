const request = require('supertest');
const express = require('express');
const { registerUser } = require('../../DB/script/queriesfonction'); // Mock de la fonction DB
const registerRouter = require('./register'); // Le fichier contenant votre route d'enregistrement

jest.mock('../../DB/script/queriesfonction');

const app = express();
app.use(express.json());
app.use(registerRouter);

describe('POST /register', () => {
  test('should return 400 if name, email, or password is missing', async () => {
    const response = await request(app)
      .post('/register')
      .send({ name: '', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Veuillez fournir toutes les informations nécessaires.');
  });

  test('should return 400 if password is less than 6 characters', async () => {
    const response = await request(app)
      .post('/register')
      .send({ name: 'John', email: 'test@example.com', password: 'short' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Le mot de passe doit contenir au moins 6 caractères.');
  });

  test('should return 400 if email is invalid', async () => {
    const response = await request(app)
      .post('/register')
      .send({ name: 'John', email: 'invalidemail', password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Veuillez fournir une adresse email valide.');
  });

  test('should return 400 if name is less than 2 characters', async () => {
    const response = await request(app)
      .post('/register')
      .send({ name: 'J', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Le nom et le prénom doivent contenir au moins 2 caractères.');
  });

  test('should return 200 and a success message if registration is successful', async () => {
    registerUser.mockResolvedValue({}); // Simuler une réponse réussie de registerUser

    const response = await request(app)
      .post('/register')
      .send({ name: 'John Doe', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Utilisateur John Doe enregistré avec succès.');
  });

  test('should return 400 if registerUser returns an error', async () => {
    registerUser.mockResolvedValue({ error: 'Email already exists.' }); // Simuler une erreur de l'utilisateur existant

    const response = await request(app)
      .post('/register')
      .send({ name: 'John Doe', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Email already exists.');
  });

  test('should return 500 if there is a server error', async () => {
    registerUser.mockRejectedValue(new Error('Database error')); // Simuler une erreur interne

    const response = await request(app)
      .post('/register')
      .send({ name: 'John Doe', email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(500);
    expect(response.body.message).toBe('Erreur interne du serveur.');
  });
});
