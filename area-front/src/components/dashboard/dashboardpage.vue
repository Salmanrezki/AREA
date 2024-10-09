<template>
  <div>
    <HeaderPage />
    <v-container>
      <div class="black-box">
        <div class="modules-list">
          <!-- Section Titre -->
          <div class="section-title">
            <h1 class="welcome-title">Welcome to the Dashboard!</h1>
          </div>

          <v-divider></v-divider>

          <!-- Section Statistiques -->
          <div class="section-title">
            <h2 class="statistics-title">Statistics</h2>
          </div>
          <div class="info-line section-statistics">
            <h4 class="statistic-item">Nombre actions/réactions: {{ numberActionReaction }}</h4>
            <h4 class="statistic-item">Actions/réactions activé: {{ numberActionReactionEnable }}</h4>
          </div>

          <v-divider></v-divider>

          <!-- Section Profils -->
          <div class="section-title">
            <h2 class="profiles-title">Profiles</h2>
          </div>
          <div v-if="numberActionReaction === 0" class="no-profiles">
            <p>Aucune action/reaction de crée</p>
          </div>
          <div class="switch-slider section-profiles">
            <v-switch
              v-for="index in numberActionReaction"
              :key="index"
              v-model="currentProfile[index - 1]"
              :label="`${action[index - 1]}`"
              :value="index"
              color="success"
              @change="logSwitchChange(index - 1)"
              class="profile-switch"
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
          this.numberActionReactionEnable = response.data.filter(item => item.enable).length;
          this.action = response.data.map(item => item.name);
          this.currentProfile = response.data.map(item => item.enable);
        } catch (error) {
          console.error(error);
        }
      },
      async enableActionReaction(index) {
        try {
          const token = sessionStorage.getItem('authToken');
          const url = this.serverUrl + '/enableActionReaction';
          const response = await axios.post(url, {
            name: this.action[index],
          }, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          console.log(response.data);
        } catch (error) {
          console.error(error);
        }
      },
      async disableActionReaction(index) {
        try {
          const token = sessionStorage.getItem('authToken');
          const url = this.serverUrl + '/disableActionReaction';
          const response = await axios.post(url, {
            name: this.action[index],
          }, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          console.log(response.data);
        } catch (error) {
          console.error(error);
        }
      },
      logSwitchChange(index) {
        const profileName = this.action[index];
        const isEnabled = this.currentProfile[index];
        console.log(`Profil ${profileName} is now ${isEnabled ? 'enabled' : 'disabled'}`);
        if (isEnabled) {
          this.enableActionReaction(index);
        } else {
          this.disableActionReaction(index);
        }
        this.recupActionReaction();
      }
    },
    async mounted() {
      await this.recupActionReaction();
    },
  };
</script>

<style scoped>
/* Global styles */
body {
  background-color: #f5f5f5; /* Light background */
}

h1 {
  font-size: 28px;
  font-weight: bold;
  color: #333; /* Darker color for contrast */
}

.welcome-title {
  margin: 40px 0;
  text-align: center;
  font-family: 'Arial', sans-serif; /* Font family */
}

.black-box {
  background-color: white;
  color: black;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1); /* Softer shadow */
  margin: 20px auto; /* Center the box */
  max-width: 800px; /* Limit width */
}

.section-title {
  margin-bottom: 20px;
  border-bottom: 2px solid #e0e0e0; /* Underline title */
  padding-bottom: 10px;
}

.statistics-title, .profiles-title {
  color: #007bff; /* Bootstrap primary color */
}

.no-profiles {
  text-align: center;
  font-size: 18px;
  color: #7f7f7f; /* Couleur d'alerte */
  margin-top: 20px;
}

.section-statistics {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 15px; /* More padding */
  background-color: #f0f0f0; /* Light gray background */
  border-radius: 5px;
}

.statistic-item {
  font-size: 16px; /* Consistent font size */
}

.section-profiles {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 20px;
}

.switch-slider {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  margin-bottom: 20px;
}

.v-switch {
  margin-bottom: 10px;
  border-radius: 5px; /* Rounded switches */
}

.profile-switch {
  transition: background-color 0.3s ease; /* Smooth transition */
}

/* Responsive styles */
@media (max-width: 600px) {
  .info-line {
    flex-direction: column;
    align-items: flex-start;
  }

  .section-statistics {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
