<template>
  <v-app>
    <HeaderPage />
    <v-container class="privacy-container" fluid>
      <v-row justify="center">
        <v-col cols="12" md="8">
          <v-card class="pa-5" elevation="2">
            <v-card-title class="title text-h4">Politique de confidentialité</v-card-title>
            <v-card-text>
              <v-divider class="mb-5"></v-divider>

              <p class="section-title text-h5">Politique générale</p>
              <p>
                La présente politique de confidentialité décrit la manière dont le projet AREA recueille, utilise et
                protège les informations que vous nous fournissez lorsque vous utilisez le site Web de l'AREA tout comme
                pour son application mobile. Veuillez lire attentivement cette politique avant d'utiliser le site ou de
                nous fournir des informations. En utilisant le site, vous acceptez les pratiques décrites dans la
                présente politique de confidentialité.
              </p>

              <p class="section-title text-h5">Collecte et utilisation des informations</p>
              <p>
                Nous ne recueillons aucune information permettant d'identifier personnellement les utilisateurs de notre
                site. Lorsque vous naviguez sur notre site, aucune donnée personnelle n'est collectée, stockée ou
                transmise à des tiers.
              </p>

              <p class="section-title text-h5">Cookies</p>
              <p>
                Ce site n'utilise pas de cookies pour collecter des informations personnelles.
              </p>

              <p class="section-title text-h5">Partage d'informations</p>
              <p>
                Étant donné que nous ne recueillons aucune information permettant d'identifier une personne, nous ne
                partageons aucune information avec des tiers.
              </p>

              <p class="section-title text-h5">Sécurité</p>
              <p>
                Nous nous engageons à protéger vos informations personnelles, même lorsque nous ne les collectons pas.
                Nous appliquons des mesures de protection physiques, électroniques et administratives appropriées pour
                protéger les informations que nous ne collectons pas contre tout accès, modification, divulgation ou
                destruction non autorisés.
              </p>

              <p class="section-title text-h5">Modifications de la politique de confidentialité</p>
              <p>
                Nous nous réservons le droit de modifier la présente politique de confidentialité à tout moment. Les
                modifications entreront en vigueur dès leur publication sur le site. En continuant à utiliser le site,
                vous acceptez d'être lié par toute modification de la présente politique de confidentialité.
              </p>

              <p class="section-title text-h5">Contact</p>
              <p>
                Si vous avez des questions concernant la présente politique de confidentialité, vous pouvez nous
                contacter à l'adresse suivante : ....
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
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
color: #2c3e50;
background-color: #f9f9f9;
margin-top: 120px;
border-radius: 8px; /* Rounded corners */
box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Soft shadow */
border: 1px solid #e0e0e0; /* Light border */
transition: box-shadow 0.3s ease;
}

.privacy-container:hover {
box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15); /* Shadow on hover */
}

.title {
text-align: center;
font-size: 32px;
margin-top: 20px;
color: #34495e;
letter-spacing: 1px;
font-weight: 600;
}

.section-title {
font-weight: bold;
text-decoration: underline;
font-size: 22px;
margin-top: 30px;
margin-bottom: 15px;
color: black;
}

p {
font-size: 17px;
line-height: 1.8;
color: #555;
margin-bottom: 15px;
}

a {
color: #3498db;
text-decoration: none;
font-weight: bold;
transition: color 0.3s ease;
}

a:hover {
color: #1abc9c;
}

@media (max-width: 768px) {
.title {
  font-size: 28px;
}

.section-title {
  font-size: 20px;
}

p {
  font-size: 15px;
}
}

@media (max-width: 480px) {
.title {
  font-size: 24px;
  margin-top: 15px;
}

.section-title {
  font-size: 18px;
  margin-top: 15px;
}

p {
  font-size: 14px;
  line-height: 1.6;
}
}

</style>
