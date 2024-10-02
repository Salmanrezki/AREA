#!/bin/bash
 
# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'
 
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
 
# Fonction pour run le docker dans deux terminaux séparés
start() {
    # Ouvrir un nouveau terminal pour Backend_Server
    gnome-terminal -- bash -c "cd Backend_Server && ./docker.sh -rb; exec bash"
    # Ouvrir un autre terminal pour area-front
    gnome-terminal -- bash -c "cd area-front && ./docker.sh -rb; exec bash"
}
 
run_tests() {
    ./Backend_Server/docker.sh -t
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
    -t|--test)
        run_tests
        exit 0
        ;;
esac
 
# Si aucune option n'est fournie, affiche l'aide
show_help