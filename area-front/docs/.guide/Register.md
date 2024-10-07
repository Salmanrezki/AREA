# Composant SigninForm

Ce composant représente un formulaire d'inscription pour l'enregistrement des utilisateurs.

## Utilisation

```html
<template>
    <SigninForm></SigninForm>
</template>

<script>
import SigninForm from './components/SigninForm.vue';

export default {
    components: {
        SigninForm
    }
}
</script>
```

## Props

Ce composant n'accepte aucune prop.

## Événements

Ce composant n'émet aucun événement.

## Slots

Ce composant n'a pas de slots.

## Dépendances

Ce composant repose sur les dépendances suivantes :

- `v-img` de Vuetify pour afficher le logo
- `v-card` de Vuetify pour la mise en page de la carte
- `v-text-field` de Vuetify pour les champs de saisie
- `mdi-account`, `mdi-email`, `mdi-lock-outline`, `mdi-eye-outline`, `mdi-eye-off-outline` de Material Design Icons pour les icônes
- `bcryptjs` pour le hachage des mots de passe
- `axios` pour effectuer des requêtes HTTP

## Données

Ce composant possède les propriétés de données suivantes :

- `logo` : Le chemin vers l'image du logo
- `visible` : Un booléen indiquant si le champ du mot de passe est visible ou non
- `name` : Le nom de l'utilisateur
- `email` : L'email de l'utilisateur
- `password` : Le mot de passe de l'utilisateur
- `confirmPassword` : La confirmation du mot de passe de l'utilisateur
- `errorMessage` : Un message d'erreur à afficher en cas d'erreur lors de l'inscription
- `serverUrl` : L'URL du serveur pour effectuer la demande d'inscription

## Méthodes

Ce composant définit les méthodes suivantes :

- `handleVisibility` : Bascule la visibilité du champ de mot de passe
- `handleSubmit` : Gère la soumission du formulaire en validant les entrées et en effectuant une demande d'inscription au serveur

C'est tout ! Vous pouvez maintenant utiliser le composant `SigninForm` dans votre application pour permettre aux utilisateurs de s'inscrire.