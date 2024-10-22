# Utiliser une image Node.js officielle comme image de base
FROM node:18-alpine

# Définir le répertoire de travail
WORKDIR /usr/src/app

# Copier package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances
RUN npm install googleapis express open mysql2 jsonwebtoken dotenv cors bcrypt nodemailer --save-dev supertest jest axios

# Copier tout le reste du code source
COPY . .

# Exposer le port de l'application
EXPOSE 8080

# Commande pour démarrer l'application
CMD ["npm", "start"]
