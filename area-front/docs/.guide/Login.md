# Formulaire de Connexion

Ceci est un composant de formulaire de connexion implémenté en utilisant Vue.js et Vuetify. Il permet aux utilisateurs de saisir leur adresse e-mail et leur mot de passe pour se connecter à l'application.

## Utilisation

Pour utiliser ce composant, incluez-le dans votre projet Vue.js et importez les dépendances nécessaires. Assurez-vous de fournir l'URL du serveur dans la variable `serverUrl`.

```vue
<template>
    <LoginForm />
</template>

<script>
import LoginForm from './LoginForm.vue';

export default {
    components: {
        LoginForm,
    },
};
</script>
```

## Props

Ce composant n'accepte aucune prop.

## Événements

Ce composant émet les événements suivants :

- `login` : Déclenché lorsque l'utilisateur clique sur le bouton "connexion". L'e-mail et le mot de passe saisis par l'utilisateur sont passés en arguments.

## Slots

Ce composant n'a pas de slots.

## Style

Ce composant utilise Vuetify pour le style. Vous pouvez personnaliser l'apparence du formulaire en modifiant les classes et les styles de Vuetify.

## Dépendances

Ce composant nécessite les dépendances suivantes :

- Vue.js
- Vuetify
- axios

Assurez-vous d'installer ces dépendances avant d'utiliser le composant.