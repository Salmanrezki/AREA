# Utiliser une image Node.js de base
FROM node:18

# Installer les outils de test et de performance comme ApacheBench (ab)
RUN apt-get update && apt-get install -y \
  apache2-utils \
  curl \
  git \
  && rm -rf /var/lib/apt/lists/*

# Créer un répertoire de travail
WORKDIR /usr/src/app

# Copier les scripts de tests
COPY ./tests ./tests

# Copier le script principal de test
COPY ./test.sh ./test.sh

# Donner les droits d'exécution aux fichiers de test
RUN chmod +x ./tests/*.sh
RUN chmod +x ./test.sh

