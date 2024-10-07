# Utiliser une image Node.js officielle comme image de base
FROM node:latest

# Définir le répertoire de travail
WORKDIR /usr/src/app

# Copier package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances
RUN npm install
RUN npm install googleapis
RUN npm install express open
RUN npm install mysql2
RUN npm install jsonwebtoken
RUN npm install dotenv
RUN npm install cors
RUN npm install bcrypt
RUN npm install nodemailer
RUN npm install --save-dev supertest jest

# Copier tout le reste du code source
COPY . .

# Exposer le port de l'application
EXPOSE 4242

# Commande pour démarrer l'application
CMD ["npm", "start"]
