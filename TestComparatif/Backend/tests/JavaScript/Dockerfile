# Utiliser une image Node.js de base
FROM node:18

# Créer un répertoire de travail
WORKDIR /usr/src/app

# Copier les fichiers de configuration
COPY package*.json ./
RUN npm install

# Copier les scripts de tests
COPY ./tests ./tests

# Copier le script principal de test
COPY ./test.sh ./test.sh

# Copier le code de l'application
COPY . .

# Donner les droits d'exécution aux fichiers de test
RUN chmod +x ./tests/*.sh
RUN chmod +x ./test.sh

# Exposer le port de l'application
EXPOSE 3000

