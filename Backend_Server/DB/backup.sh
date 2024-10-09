#!/bin/sh

DATABASE_HOST=db_area
DATABASE_USER=sammy
DATABASE_PASSWORD=password

# Répertoire de sauvegarde
BACKUP_DIR="/home"

# Attendre que MySQL soit prêt
until mysqladmin ping -h "$DATABASE_HOST" -u "$DATABASE_USER" -p"$DATABASE_PASSWORD" &>/dev/null; do
    echo "En attente de MySQL..."
    sleep 2
done

# Vérifier le nombre de fichiers de sauvegarde
BACKUP_COUNT=$(ls -1 ${BACKUP_DIR}/backup_*.sql 2>/dev/null | wc -l)

# Si plus de 7 fichiers de sauvegarde, supprimer le plus ancien
if [ "$BACKUP_COUNT" -gt 7 ]; then
    OLDEST_FILE=$(ls -1t ${BACKUP_DIR}/backup_*.sql | tail -n 1)
    echo "Suppression de l'ancienne sauvegarde : $OLDEST_FILE"
    rm "$OLDEST_FILE"
fi

# Exécuter mysqldump pour créer une nouvelle sauvegarde
NEW_BACKUP="${BACKUP_DIR}/backup_$(date +%F_%H-%M-%S).sql"
echo "Création d'une nouvelle sauvegarde : $NEW_BACKUP"
exec mysqldump -h "$DATABASE_HOST" -u "$DATABASE_USER" -p"$DATABASE_PASSWORD" AREA_DB > "$NEW_BACKUP"
