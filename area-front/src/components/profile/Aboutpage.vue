<template>
    <v-container class="privacy-container">
      <HeaderPage />
  
      <v-row>
        <v-col cols="12">
          <h1 class="title">À propos</h1>
        </v-col>
      </v-row>
  
      <v-row>
        <v-col cols="12">
          <p class="section-title">Information du projet</p>
          <p>
            Le projet AREA (Application for Real-time Exchange of Applications) est un projet pédagogique inspiré du service IFTTT ('If This Then That'). Ce projet est un exercice destiné aux étudiants pour qu'ils puissent créer une plateforme permettant l'automatisation d'actions entre différentes applications et services en ligne.
          </p>
        </v-col>
      </v-row>
    </v-container>
  </template>
  
  <script>
  import HeaderPage from '../header.vue';
  export default {
    name: 'AboutPage',
    components: {
      HeaderPage,
    },
  };
  </script>
  
  <style scoped>
  .privacy-container {
    max-width: 800px;
    margin: 120px auto 0 auto;
    padding: 30px;
    background-color: #f9f9f9;
    border-radius: 8px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
  }
  
  .title {
    text-align: center;
    font-size: 32px;
    margin-bottom: 20px;
    color: #2c3e50;
  }
  
  .section-title {
    font-weight: bold;
    text-decoration: underline;
    font-size: 22px;
    margin-bottom: 15px;
  }
  
  p {
    font-size: 16px;
    line-height: 1.8;
    text-align: justify;
  }
  
  /* Styles Responsifs */
  @media (max-width: 768px) {
    .title {
      font-size: 24px;
    }
    .section-title {
      font-size: 18px;
    }
    p {
      font-size: 14px;
    }
  }
  
  @media (max-width: 480px) {
    .title {
      font-size: 20px;
    }
    .section-title {
      font-size: 16px;
    }
    p {
      font-size: 12px;
      line-height: 1.4;
    }
  }
  </style>
  