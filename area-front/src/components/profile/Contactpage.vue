<template>
  <v-container>
    <HeaderPage />
    <v-row justify="center">
      <v-col cols="12" sm="10" md="8" lg="6">
        <v-card class="pa-4">
          <v-card-title class="text-h4 mb-4 text-center">Contact</v-card-title>          <v-card-text>
            <v-card-text>
              <p>Une question, une suggestion, ou simplement envie de discuter ? Nous sommes là pour vous !</p>
              <p>N'hésitez pas à nous contacter par email ou par téléphone.</p>
              <p>Nous serons ravis de vous répondre dans les plus brefs délais !</p>
              <p>Vous pouvez également nous suivre sur nos réseaux sociaux pour rester informé de nos nouveautés et
                actualités. Rejoignez notre communauté et ne manquez rien !</p>
            </v-card-text>
            <v-card-actions class="justify-center">
              <v-btn icon href="https://www.facebook.com" target="_blank">
                <img src="../../assets/facebook.png" alt="Logo facebook" width="30" height="30" />
              </v-btn>
              <v-btn icon href="https://www.instagram.com" target="_blank">
                <img src="../../assets/instagram.png" alt="Logo instagral" width="30" height="30" />
              </v-btn>
              <v-btn icon href="https://www.twitter.com" target="_blank">
                <img src="../../assets/x.png" alt="Logo X" width="30" height="30" />
              </v-btn>
            </v-card-actions>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import HeaderPage from '../header.vue';
export default {
  name: 'Contact',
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
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin-top: 120px;
  text-align: center; /* Center align all text */
  transition: all 0.3s ease;
}

.privacy-container:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.title {
  font-size: 32px;
  margin-top: 0;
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
}

.social-media {
  margin-top: 20px;
}

.logo {
  width: 40px; /* Smaller icon size for a sleeker look */
  height: 40px;
  margin: 0 10px;
  transition: transform 0.3s ease; /* Smooth animation on hover */
}

.logo:hover {
  transform: scale(1.2); /* Enlarge icon on hover */
}

/* Responsive Styles */
@media (max-width: 768px) {
  .privacy-container {
    padding: 20px;
  }

  .title {
    font-size: 28px;
  }

  .section-title {
    font-size: 20px;
  }

  p {
    font-size: 14px;
  }

  .logo {
    width: 35px;
    height: 35px;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 24px;
  }

  .section-title {
    font-size: 18px;
  }

  p {
    font-size: 13px;
    line-height: 1.6;
  }

  .logo {
    width: 30px;
    height: 30px;
  }
}
</style>
