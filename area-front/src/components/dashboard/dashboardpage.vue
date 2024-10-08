<template>
  <div>
    <HeaderPage />
    <v-container>
      <div class="black-box">
        <div class="modules-list">
          <h1 class="welcome-title">Welcome to the Dashboard!</h1>
          <div class="info-line">
            <h4>Nombre actions/réactions: {{ numberActionReaction }}</h4>
            <h4>Activités: {{ numberActionReactionEnable }}</h4>
          </div>

          <div class="switch-slider">
            <v-switch
              v-for="index in numberActionReactionEnable" 
              :key="index"
              v-model="currentProfile"
              :label="`Profil ${action[index - 1]}`"  
              :value="index"
              color="success"
            ></v-switch>
          </div>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script>
import { tr } from 'vuetify/locale';
import HeaderPage from '../header.vue';
import axios from 'axios';

export default {
  name: 'DashboardPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      numberActionReaction: 0,
      numberActionReactionEnable: 0,
      action: [],
      currentProfile: [],
      serverUrl: import.meta.env.VITE_SERVER_URL,
    };
  },
  methods: {
    async recupActionReaction() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getAllActionReaction';
        const response = await axios.post(url, null, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response.data);
        this.numberActionReaction = response.data.length;
        this.numberActionReactionEnable = response.data.length;
        this.action = response.data.map(item => item.name);
        this.currentProfile = Array.from({ length: this.numberActionReactionEnable }, (_, i) => i + 1);
      } catch (error) {
        console.error(error);
      }
    }
  },
  async mounted() {
    await this.recupActionReaction();
  },
};
</script>

<style scoped>
h1 {
  font-size: 24px;
}
.welcome-title { /* Ajout de la classe */
  margin: 20px 0; /* Espacement autour du titre */
  text-align: center; /* Centrer le texte */
}
.black-box {
  background-color: white;
  color: black;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}
.info-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 10px;
  border: 1px solid transparent;
}

.switch-slider {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}
.modules-list {
  margin-top: 16px;
}
@media (max-width: 600px) {
  .info-line {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
