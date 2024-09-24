# Utiliser une image Node.js officielle comme image de base
FROM node:16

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

# Copier tout le reste du code source
COPY . .

# Exposer le port de l'application
EXPOSE 4242

# Commande pour démarrer l'application
CMD ["npm", "start"]
