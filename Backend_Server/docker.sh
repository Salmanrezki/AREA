#!/bin/bash

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # Réinitialisation de la couleur

# Fonction pour afficher l'aide
show_help() {
    echo -e "${GREEN}Utilisation du script :${NC}"
    echo -e "  ./docker.sh [option]"
    echo -e ""
    echo -e "${GREEN}Options :${NC}"
    echo -e "  -h, --help          Affiche ce message d'aide"
    echo -e "  -s, --start         Démarre le serveur"
    echo -e "  -r, --reset         Réinitialise le serveur (pour recreer les DB)"
}

# Fonction pour run le docker
start() {
    docker-compose up
}

# Fonction pour installer les dépendances
reset () {
    sudo docker-compose down
    sudo docker volume rm backend_server_db_data
    sudo docker-compose up --build
}

# Fonction pour build le docker
build() {
    sudo docker-compose up --build
}

# Vérifie les options
case "$1" in
    -h|--help)
        show_help
        exit 0
        ;;
    -s|--start)
        start
        exit 0
        ;;
    -r|--reset)
        reset
        exit 0
        ;;
    -b|--build)
        build
        exit 0
        ;;
esac

# Si aucune option n'est fournie, affiche l'aide
show_help