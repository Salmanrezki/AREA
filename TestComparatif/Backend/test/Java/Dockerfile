# Utilise une image de base avec OpenJDK
FROM openjdk:24-slim-bullseye

# Installer des utilitaires nécessaires comme curl, git
RUN apt-get update && apt-get install -y \
  curl \
  git \
  maven \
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

