#!/bin/bash
 
# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'
 
PASSWORD="password"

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
    # demander une confirmation avec un mot de passe
    echo -e "${RED}ATTENTION : Cette action va supprimer toutes les données de la base de données.${NC}"
    read -p "Voulez-vous continuer ? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]
    then
        exit 1
    fi
    # demander le mot de passe pour confirmer, contenu dans la variable PASSWORD
    read -p "Entrez le mot de passe : " -s
    echo
    if [[ ! $REPLY == $PASSWORD ]]
    then
        echo -e "${RED}Mot de passe incorrect.${NC}"
        exit 1
    fi
    docker-compose down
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
 
clean() {
    docker image prune -a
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
    -c|--clean)
        clean
        exit 0
        ;;
esac
 
# Si aucune option n'est fournie, affiche l'aide
show_help
