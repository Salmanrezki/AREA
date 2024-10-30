# Area Frontend

Il s'agit de la partie front-end de l'application Area, développée en Vue.js et utilisant le framework Vuetify pour l'interface utilisateur. Cette application est conteneurisée avec Docker afin de simplifier sa gestion et son déploiement.

## Prérequis

Avant de commencer, assurez-vous d'avoir installé **Docker** et **Docker Compose** . Vous trouverez ci-dessous des liens utiles pour vous guider dans leur installation:

- [Installer Docker](https://docs.docker.com/get-docker/)
- [Installer Docker Compose](https://docs.docker.com/compose/install/)

## Démarage du front

script `docker.sh` avec les options appropriées. Utilisez la commande suivante :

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

<!-- ## Structure du projet

La parie front de ce projet est structuré comme suit:
```bash
structure
``` -->

## Présentation du projet

Une fois le front-end démarré, vous pouvez accéder aux différentes pages suivantes :

# Connexion

Cette page permet à l'utilisateur de se connecter avec son adresse e-mail et son mot de passe. Si vous n'avez pas de compte, vous devez d'abord vous inscrire sur la page d'enregistrement.

# Enregistrement

Cette page permet à l'utilisateur de s'inscrire sur l'application en fournissant son nom, son adresse e-mail et un mot de passe.

# Dashboard

Cette page représente la page d'accueil du projet, offrant un point de départ centralisé pour les utilisateurs. Elle fournit un aperçu général du projet, ainsi qu'un accès facile aux différentes sections et fonctionnalités disponibles, facilitant ainsi la navigation et l'interaction avec le contenu proposé
# Action & Réaction

Cette page sert à gérer les différentes actions et réactions. Elle propose une liste de services qui peuvent être connectés entre eux via des liens.

# Profil

Cette page contient des sous pages telques **Paramètre du compte** , **A propos**, **Contact**, **Politique privée**.

## Remarques

Assurez-vous que votre fichier de sauvegarde est accessible et correctement monté dans le conteneur pour une restauration réussie.
Si vous rencontrez des problèmes ou des erreurs, consultez les logs du conteneur Docker pour plus de détails.
N'oubliez pas de faire le .env, le dossier /DB/db_backup ce génére tout seul.
Si tout de même un problème subsiste, contactez moi.