# File Parser Page

## Description

Cette page permet aux utilisateurs de télécharger un fichier JSON, de le parser et d'envoyer les données analysées à un serveur. L'interface est construite avec Vue.js et utilise Vuetify pour le style.

## Fonctionnalités

- **Téléchargement de fichiers** : Les utilisateurs peuvent télécharger des fichiers au format JSON.
- **Analyse du fichier JSON** : Le contenu du fichier JSON est analysé pour extraire des paires clé-valeur.
- **Envoi des données** : Les données analysées peuvent être envoyées à un serveur via une requête HTTP POST.

## Utilisation

1- Accédez à la page de parsing de fichiers.

2- Cliquez sur le bouton "Upload File" pour télécharger un fichier JSON.

3- Après le téléchargement, les paires clé-valeur extraites s'affichent à l'écran.

4- Cliquez sur "Send Data to Server" pour envoyer les données analysées au serveur

## Détails de l'implémentation

# Composants

- **v-file-input** : Composant permettant aux utilisateurs de télécharger un fichier JSON.
- **v-btn** : Bouton pour envoyer les données analysées au serveur.

# Méthodes

- **readFile** : Lit le fichier sélectionné et tente de le parser. En cas d'échec, un message d'erreur est affiché.
- **parseContent** : Analyse le contenu JSON et extrait les paires clé-valeur.
- **sendDataToServer** : Envoie les données analysées au serveur via une requête POST.
- **showPopupMessage** : Affiche des messages contextuels à l'utilisateur.