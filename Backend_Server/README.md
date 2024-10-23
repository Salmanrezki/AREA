# Backend Server

C'est le serveur backend de l'application AREA, développé en JavaScript et utilisant une base de données MySQL. Il est conteneurisé à l'aide de Docker et orchestré avec Docker Compose pour une gestion simplifiée.

## Prérequis

Avant de commencer, assurez-vous d'avoir installé **Docker** et **Docker Compose** sur votre machine. Vous pouvez trouver les instructions d'installation en suivant les liens ci-dessous :

- [Installer Docker](https://docs.docker.com/get-docker/)
- [Installer Docker Compose](https://docs.docker.com/compose/install/)


## Fichier `.env`

Un fichier `.env` doit être présent à la racine de votre projet. Ce fichier contient des informations de configuration sensibles et doit être configuré comme suit :

```bash
SECRET_KEY=1234567
API_PORT=4242
JWT_EXPIRATION=1h
DATABASE_HOST=db_area
DATABASE_USER=sammy
DATABASE_PASSWORD=password
DATABASE_NAME=AREA_DB
DATABASE_PORT=3306

MYSQL_ROOT_PASSWORD=password
MYSQL_DATABASE=AREA_DB
MYSQL_USER=sammy
MYSQL_PASSWORD=password

IP_SERVER=localhost
```

Assurez-vous de ne pas partager ce fichier publiquement, car il contient des informations sensibles.

## Démarrage du Serveur


Pour exécuter le programme, il vous suffit d'exécuter le script `docker.sh` avec les options appropriées. Utilisez la commande suivante :

```bash
./docker.sh -rb
```

## Options du script docker.sh

```bash
-r: Réinitialise le serveur (pour recreer la DB).
-rb: rebuild le projet
-b: Build le docker.
-h: Pour en savoir plus
-t: Test
```

## Test avec jest

Des tests sont réalisés avec Jest, et ils sont situés dans le même dossier que les fichiers correspondants. Par exemple, le fichier `login.js` aura son test dans `login.test.js`.

### Exécution des Tests

Pour exécuter les tests, vous pouvez utiliser le script `docker.sh` avec l'option `-t`. Cela exécutera tous les tests à l'intérieur du conteneur Docker. Utilisez la commande suivante :

```bash
./docker.sh -t
```

### Structure des Tests

Chaque route ou fonctionnalité importante du backend doit avoir son propre fichier de test, par exemple :

- `login.test.js` pour les tests de connexion
- `register.test.js` pour les tests d'inscription

Les tests incluent des scénarios pour les réponses réussies, ainsi que pour les erreurs potentielles, ce qui garantit que l'application se comporte comme prévu dans différentes situations.

### Note

Assurez-vous que les bases de données de test sont configurées correctement et que les utilisateurs de test sont créés avant d'exécuter les tests, afin d'éviter des échecs dus à des données manquantes.

## Fonctionnement du Login/Register

Exemple ici avec l'utilisation de curl

### Inscription

Pour s'inscrire et créer un compte, vous pouvez utiliser `curl` avec la commande suivante :

```bash
curl -H "Authorization: Bearer <token si mobile/web (fournis dans la DB et affiché au démarrage du serveur)>" \
     "http://localhost:4242/register?name=John&surname=Doe&email=johndoe@example.com&password=123456"
```

### Connexion

Après avoir créé un compte, vous pouvez vous connecter avec la commande suivante :

```bash
curl -H "Authorization: Bearer <token si mobile/web (fournis dans la DB et affiché au démarrage du serveur)>" \
     "http://localhost:4242/login?email=johndoe@example.com&password=123456"
```

### Réponse de Connexion

Une fois connecté, un token devrait vous être retourné, sous cette forme :

```bash
{
    "message": "Connexion réussie pour johndoe@example.com.",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImpvaG5kb2VAZXhhbXBsZS5jb20iLCJpYXQiOjE3MjcxOTA1NDIsImV4cCI6MTcyNzE5NDE0Mn0.9Yc32J8cgCTLSPVbouib08r-kTQWP9qbMl99uFVY3Ug"
}
```

### Accès aux Autres Pages

Une fois connecté, pour accéder aux autres pages, vous devrez utiliser le nouveau token (valide 1 heure). Par exemple, pour accéder à votre profil utilisateur :

```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImpvaG5kb2VAZXhhbXBsZS5jb20iLCJpYXQiOjE3MjcxOTA1NDIsImV4cCI6MTcyNzE5NDE0Mn0.9Yc32J8cgCTLSPVbouib08r-kTQWP9qbMl99uFVY3Ug" \
     "http://localhost:4242/user"
```

## Sauvegarde de la base de données

Les sauvegardes de la base de données se trouvent dans le dossier /DB/db_backup. Ce dossier contient des fichiers .sql qui représentent l'état de votre base de données au moment ou le server a était executé.

## Documentation

Pour accéder à la documentation complète des fonctions générée avec JSDoc, cliquez sur [index.html](./Doc/index.html). (/doc/index.html)


## Structure du projet

Le server est structuré comme suit :

```bash
.
├── API
│   ├── middleware
│   ├── routes
│   └── api.js
├── DB
│   ├── db_backups
│   ├── script
│   ├── backup.sh
│   └── dump.sql
├── .env
├── .gitignore
├── docker-compose.yml
├── docker.sh
├── Dockerfile
├── package.json
├── README.md
└── server.js
```

## Remarques

Assurez-vous que votre fichier de sauvegarde est accessible et correctement monté dans le conteneur pour une restauration réussie.
Si vous rencontrez des problèmes ou des erreurs, consultez les logs du conteneur Docker pour plus de détails.
N'oubliez pas de faire le .env, le dossier /DB/db_backup ce génére tout seul.
Si tout de même un problème subsiste, contactez moi.

