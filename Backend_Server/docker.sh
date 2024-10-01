#!/bin/bash

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

BASE_URL="http://localhost:4242"
TOKEN="token"
NAME="John"
SURNAME="Doe"
EMAIL="johndoe@example.com"
PASSWORD="123456"

# Fonction pour afficher l'aide
show_help() {
    echo -e "${GREEN}Utilisation du script :${NC}"
    echo -e "  ./docker.sh [option]"
    echo -e ""
    echo -e "${GREEN}Options :${NC}"
    echo -e "  -h, --help          Affiche ce message d'aide"
    echo -e "  -s, --start         Démarre le serveur"
    echo -e "  -r, --reset         Réinitialise le serveur (pour recreer la DB)"
    echo -e "  -b, --build         Build le docker"
    echo -e "  -rb, --reset-build  Réinitialise le serveur et build le docker"
}

# Fonction pour run le docker
start() {
    docker-compose up
}

# Fonction pour installer les dépendances
reset () {
    docker-compose down -v
    docker volume rm backend_server_db_data
    docker-compose up --build
}

# Fonction pour build le docker
build() {
    sudo docker-compose up --build
}

resetbuild() {
    docker-compose down
    docker-compose up --build
}

run_tests() {
    echo "=== Exécution des tests ==="

    docker exec -it area npm test

    echo -e "${GREEN}Tests terminés.${NC}"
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
    -rb|--reset-build)
        resetbuild
        exit 0
        ;;
    -t|--test)
        run_tests
        exit 0
        ;;
esac

# Si aucune option n'est fournie, affiche l'aide
show_help