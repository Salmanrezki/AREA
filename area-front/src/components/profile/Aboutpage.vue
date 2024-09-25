<template>
  <div>
    <HeaderPage />
    <div class="privacy-container">
      <h1 class="title">À propos</h1>
      <p class="section-title">Information du projet</p>
      <p>
        Le projet AREA (Application for Real-time Exchange of Applications) est un projet pédagogique inspiré du service IFTTT ('If This Then That'). Ce projet est un exercice destiné aux étudiants pour qu'ils puissent créer une plateforme permettant l'automatisation d'actions entre différentes applications et services en ligne.
      </p>
    </div>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';
export default {
name: 'PrivacyPolicy',
components: {
    HeaderPage,
},
};
</script>

<style scoped>
.privacy-container {
padding: 30px;
margin: 0 auto;
max-width: 800px;
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
color: #333;
background-color: #f9f9f9;
border-radius: 5px;
margin-top: 120px;
transition: all 0.3s ease;
}

.title {
text-align: center;
font-size: 32px;
margin-top: 20px;
color: #2c3e50;
}

.section-title {
font-weight: bold;
text-decoration: underline;
font-size: 22px;
margin-top: 20px;
margin-bottom: 15px;
}

p {
font-size: 16px;
line-height: 1.8;
margin-top: 10px;
margin-bottom: 10px;
text-align: justify;
}

/* Responsive Styles */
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
  margin-top: 15px;
}

.section-title {
  font-size: 16px;
  margin-top: 15px;
}

p {
  font-size: 12px;
  line-height: 1.4;
}
}
</style>
