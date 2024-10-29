
# Area Front - Page Dashboard

Cette page représente le tableau de bord front-end du projet **Area**. Elle permet d'afficher des statistiques, de gérer les actions/réactions, et de permettre aux utilisateurs d'activer ou désactiver certaines actions directement depuis l'interface. Le composant est développé en **Vue.js** avec **Vuetify** pour la mise en page et le style.

## Fonctionnalités

- **Section Statistiques** : Affiche le nombre total d'actions/réactions et le nombre actuellement activé.
- **Section Profils** : Permet aux utilisateurs de basculer l'état des actions/réactions via des interrupteurs.
- **Données dynamiques** : Le composant récupère les données depuis le serveur backend et met à jour l'interface en temps réel.

## Installation du projet

### Prérequis

- **Node.js** et **npm** doivent être installés sur votre machine.
- Le serveur backend doit être en cours d'exécution et accessible (assurez-vous de définir la bonne URL dans le fichier `.env`).

## Utilisation

Le composant `DashboardPage` affiche le nombre d'actions/réactions créées et permet aux utilisateurs d'activer ou désactiver celles-ci. Il est structuré comme suit :

- **Section Statistiques** : Affiche le nombre total d'actions/réactions et combien sont activées.
- **Section Profils** : Liste toutes les actions/réactions avec un interrupteur pour chacune afin de basculer leur état.

### Appels API

Le composant interagit avec le backend via les points d'API suivants :

1. **`GET /getAllActionReaction`** : Récupère toutes les actions et réactions.
2. **`POST /enableActionReaction`** : Active une action/réaction spécifique.
3. **`POST /disableActionReaction`** : Désactive une action/réaction spécifique.

### Comment basculer les profils

- Chaque action/réaction peut être activée ou désactivée via les interrupteurs dans la **Section Profils**.
- Lorsque l'état d'un interrupteur change, un appel API est effectué pour mettre à jour le statut dans le backend.

## Structure du code

- **`template`** : La mise en page du tableau de bord, incluant le titre, les statistiques et les interrupteurs de profil.
- **`script`** : Contient les propriétés de données, les méthodes pour récupérer et mettre à jour les données, ainsi que les hooks du cycle de vie.
  - `recupActionReaction` : Récupère toutes les actions et réactions.
  - `enableActionReaction` : Active une action/réaction spécifique.
  - `disableActionReaction` : Désactive une action/réaction spécifique.
  - `logSwitchChange` : Gère les basculements des interrupteurs et met à jour l'état.
- **`style`** : Styles scoped pour le composant, incluant la réactivité et les ajustements de mise en page.