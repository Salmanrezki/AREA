```markdown
# Actions & Reactions

<div class="rectangle-container-wrapper">
    <div class="rectangle-container">
        <canvas class="connection-canvas"></canvas>

        <div v-for="rect in rectangles" :key="rect.id" :style="rect.style" class="rectangle">
            <span class="rectangle-name">{{ rect.name }}</span>
        </div>
    </div>
</div>

## Description

Ce document décrit une application web intitulée "Actions & Reactions". L'application permet de créer des rectangles et de les connecter entre eux à l'aide de lignes.

## Fonctionnalités

- Création de rectangles dynamiques
- Connexion de rectangles pour former des relations
- Dessin de lignes entre les rectangles

## Installation

Pour exécuter l'application, suivez les étapes suivantes :

1. Clonez le dépôt GitHub.
2. Installez les dépendances en exécutant la commande `npm install`.
3. Lancez l'application en exécutant la commande `npm run start`.

## Configuration

Aucune configuration supplémentaire n'est requise pour exécuter l'application.

## Utilisation

Une fois l'application lancée, vous pouvez effectuer les actions suivantes :

- Cliquez sur un rectangle pour le sélectionner.
- Cliquez sur un autre rectangle pour créer une connexion entre les deux.
- Faites glisser un rectangle pour le déplacer.

N'hésitez pas à personnaliser le contenu selon vos besoins.