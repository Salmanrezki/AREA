<template>
  <HeaderPage />
  <div class="page">
    <div class="profiles">
      <v-row>
        <v-switch class="profile-switch"
          v-model="switch1"
          color="primary"
          @change="updateData"
        ></v-switch>
        <v-col>
        <!-- to set a placeholder we can use 'placeholder' attribute like this -->
          <select v-model="selectedProfile" @change="updateData" class="custom-select" value="test">
            <option value="" disabled selected>Choisissez un profil</option>
            <option v-for="module in profile" :key="module.name">
              {{ module.name }}
            </option>
            <option value="newProfile">New</option>
          </select>
        </v-col>
      </v-row>
    </div>
    <!-- si un profil a était choisis -->
    <div v-if="selectedProfile">
      <div class="AR-container">
        <div class="action-box">
          <h3>Action</h3>
          <div class="action-container">
            <div class="action-service">
              <div class="action-icon">
                <v-icon>mdi-lightbulb-on</v-icon>
              </div>
              <div class="action-service-select">
                <select>
                  <!-- afficher les services contenus dans modules -->
                  <option v-for="module in modules_data_dict" :key="module.name">
                    {{ module.data }}
                  </option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
            <div class="action">
              <div class="action-icon">
              </div>
              <div class="action-select">
                <select>
                  <option value="action1">Action 1</option>
                  <option value="action2">Action 2</option>
                  <option value="action3">Action 3</option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
          </div>
        </div>
        <div class="reaction-box">
          <h3>Réaction</h3>
          <div class="reaction-container">
            <div class="reaction-service">
              <div class="reaction-icon">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/2560px-Gmail_icon_%282020%29.svg.png" alt="Gmail" height="35">
              </div>
              <div class="reaction-service-select">
                <select>
                  <option value="service1">Service 1</option>
                  <option value="service2">Service 2</option>
                  <option value="service3">Service 3</option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
            <div class="reaction">
              <div class="reaction-icon">
              </div>
              <div class="reaction-select">
                <select>
                  <option value="reaction1">Réaction 1</option>
                  <option value="reaction2">Réaction 2</option>
                  <option value="reaction3">Réaction 3</option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';
import axios from 'axios';

export default {
  name: 'ActionReactionPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      names: [
        { name: 'Profil 1' },
        { name: 'Profil 2' },
        { name: 'Profil 3' },
      ],
      modules: [],
      modules_data_dict: {},
      selectedProfile: null,  // Profil sélectionné via le select
      serverUrl: import.meta.env.VITE_SERVER_URL,
      profile: [],
    };
  },
  mounted() {
    this.updateData();
    this.getProfile();
  },
  methods: {
    async updateData() {
      this.modules = await this.getComponents();
      console.log(this.modules);
      // Mise à jour des données pour chaque module
      let test = 0;
      for (let component of this.modules) {
        const res = this.getComponentStatus(component);
        console.log(res.message);
        if (res === 'connected') {
          console.log('connected');
          this.modules_data_dict[test] = {
            data: this.modules[component],
            status: 'connected',
          };
          test++;
        }
        // this.modules_data_dict[component] = {
        //   data: this.modules[component],
        //   status: await this.getComponentStatus(component)
        // };
        // this.modules_data_dict[component].data = [];
        // if (this.modules_data_dict[component].status === 'connected') {
        //   for (let node of await this.getModuleAssets(component)) {
        //     this.modules_data_dict[component].data.push({
        //       id: node.id,
        //       name: node.name,
        //       action: node.action
        //     });
        //   }
        // }
      }
    },

    async getComponents() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components';
        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          return response.data;
      } catch (error) {
          console.error('Error fetching components:', error);
          return [];
      }
    },

    async getComponentStatus(component) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components/' + component + '/status';
        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          return response.data;
      } catch (error) {
          console.error('Error fetching component status:', error);
          return null;
      }
    },

    async getProfile() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getAllActionReaction';
        const response = await axios.post(url, null, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          this.profile = response.data;
          return response.data;
      } catch (error) {
          return null;
      }
    },
  }
}
</script>

<style scoped>
.page {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #eeeeee;
}

.profiles {
  position: absolute;
  top: 50px;
  left: 50px;
  width: 200px;
  height: 50px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  padding: 0;
}

.profile-switch {
  margin-left: 20px;
  margin-bottom: 0;
}

/* Style du select HTML natif */
.custom-select {
  position: absolute;
  width: calc(100% - 77px);
  height: calc(100% - 16px);
  margin: 8px;
  font-size: 16px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background-color: #fff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  appearance: none;
}

select option {
  color: #42a5f5;
  text-align: center;
}

.custom-select:focus {
  outline: none;
  border-color: #42a5f5;
  box-shadow: 0 0 8px rgba(66, 165, 245, 0.5);
}

.AR-container {
  margin-left: auto;
  margin-right: auto;
  width: 50%;
  margin-top: 300px;
  display: block;
  text-align: center;
}

.reaction-box, .action-box {
  background-color: white;
  width: 100%;
  height: 200px;
  border-radius: 10px;
  position: relative; /* Nécessaire pour le positionnement absolu des enfants */
}

.action-box {
  /*  forme de fleche */
  clip-path: polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%);
}

.reaction-box {
  margin-top: -25px;
  /*  forme de fleche */
  clip-path: polygon(0 0, 50% 20%, 100% 0, 100% 100%, 0 100%);
}

.reaction-box h3, .action-box h3 {
  position: absolute;
  margin-left: 20px;
  font-weight: 500;
  font-size: 24px;
  color: rgb(87, 87, 87);
}

.reaction-box h3 {
  position: absolute;
  bottom: 10px;
}

.action-box h3 {
  margin-top: 15px;
}

.action-service, .action, .reaction-service, .reaction {
  border-radius: 10px;
  display: flex;
  background-color: white;
  border: 2px solid #42a5f5;
  /* vertical centering */
  align-items: center;
  padding: 5px;
}

.action-container, .reaction-container {
  border: 2px solid #cccccc;
  padding: 5px;
  background-color: #d4d4d4;
  border-radius: 10px;
  gap: 20px;
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  transform: translate(-50%, -50%);
  font-size: 18px;
}

</style>
