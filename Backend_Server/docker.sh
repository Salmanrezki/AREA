#!/bin/bash

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

BASE_URL="http://localhost:4242"
TOKEN="0c07640786c368ba073b6e8a1a2a74f8969de0d44fc83241ec2da1a388efbdcc"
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
    docker-compose down
    docker volume rm backend_server_db_data
    docker-compose up --build
}

# Fonction pour build le docker
build() {
    sudo docker-compose up --build
}

resetbuilde() {
    docker-compose down
    docker-compose up --build
}

register() {
    echo "=== Inscription de l'utilisateur ==="
    RESPONSE=$(curl -H "Authorization: Bearer $TOKEN" \
                    "$BASE_URL/register?name=$NAME&surname=$SURNAME&email=$EMAIL&password=$PASSWORD" \
                    -s)

    echo "Réponse de l'inscription :"
    echo "$RESPONSE"
}

login() {
    echo "=== Connexion de l'utilisateur ==="
    RESPONSE=$(curl -H "Authorization: Bearer $TOKEN" \
                    "$BASE_URL/login?email=$EMAIL&password=$PASSWORD" \
                    -s)

    echo "Réponse de la connexion :"
    echo "$RESPONSE"

    # Extraction du token de connexion depuis la réponse JSON
    LOGIN_TOKEN=$(echo "$RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)

    if [ -n "$LOGIN_TOKEN" ]; then
        echo "Connexion réussie. Token : $LOGIN_TOKEN"
    else
        echo "Erreur lors de la connexion"
        exit 1
    fi
}

test_user_access() {
    echo "=== Test d'accès à /user ==="
    RESPONSE=$(curl -H "Authorization: Bearer $LOGIN_TOKEN" \
                    "$BASE_URL/user" \
                    -s)

    echo "Réponse du test /user :"
    echo "$RESPONSE"
}

test() {
    register
    login
    test_user_access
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
        resetbuilde
        exit 0
        ;;
    -t|--test)
        test
        exit 0
        ;;
esac

# Si aucune option n'est fournie, affiche l'aide
show_help