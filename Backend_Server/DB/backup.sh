#!/bin/sh

# Attendre que MySQL soit prêt
until mysqladmin ping -h db_area -u sammy --password=password; do
    echo "En attente de MySQL..."
    sleep 2
done

# Exécuter mysqldump
exec mysqldump -h db_area -u sammy -ppassword AREA_DB > /home/backup_$(date +%F_%H-%M-%S).sql
