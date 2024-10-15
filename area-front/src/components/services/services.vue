<template>
  <v-container>
    <HeaderPage />
    <v-row class="justify-center">
      <v-col cols="12" md="8" class="text-center">
        <h1>Services</h1>
        <div class="modules-menu">
          <div v-for="(moduleData, moduleName) in modules_data_dict" :key="moduleName">
            <v-btn class="mr-2" @click="openSettings(moduleName)">
              <v-icon class="menu-status" :color="moduleData.status === 'connected' ? 'green' : '#a11'">
                mdi-circle
              </v-icon>
              {{ moduleName }}
              <v-icon small class="ml-2">mdi-cog</v-icon>
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="headline">Settings for {{ selectedModule }}</span>
        </v-card-title>
        <v-card-text>
          <div>
            <!-- Vérification si le module sélectionné est "GMAIL" -->
            <template v-if="selectedModule === 'gmail'">
              <template v-if="modules_data_dict['gmail'].status === 'connected'">
                <v-btn color="red" @click="disconnectGmail">Déconnecter</v-btn>
              </template>
              <template v-else>
                <FileParserPage />
              </template>
            </template>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="dialog = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import HeaderPage from '../header.vue';
import FileParserPage from '../Parser/ParseCredentials.vue';
import axios from 'axios';

export default {
  components: {
    HeaderPage,
    FileParserPage,
  },
  data() {
    return {
      modules_data_dict: {},
      serverUrl: import.meta.env.VITE_SERVER_URL,
      dialog: false,
      selectedModule: '',
    };
  },
  mounted() {
    this.updateData();
  },
  methods: {
    async updateData() {
      this.modules = await this.getComponents();
      for (let component of this.modules) {
        this.modules_data_dict[component] = {
          data: this.modules[component],
          status: await this.getComponentStatus(component),
        };
      }
    },

    async disconnectGmail() {
      const token = sessionStorage.getItem('authToken');
      const url = this.serverUrl + '/components/gmail/disconnect';

      try {
        await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        this.modules_data_dict['gmail'].status = 'disconnected';
        console.log('Gmail déconnecté avec succès');
        await this.updateData();
      } catch (error) {
        console.error('Erreur lors de la déconnexion de Gmail:', error);
      }
    },  

    async getComponents() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components';
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        return response.data;
      } catch (error) {
        console.error('Error fetching components:', error);
      }
    },

    async getComponentStatus(component) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components/' + component + '/status';
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        return response.data.message;
      } catch (error) {
        console.error('Error fetching component status:', error);
      }
    },

    openSettings(moduleName) {
      this.selectedModule = moduleName;
      this.dialog = true;
    },
  },
};
</script>

<style scoped>
.modules-menu {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.menu-status {
  margin-right: 5px;
}

.v-btn {
  background-color: #0059ce;
  color: white;
  width: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.v-btn .v-icon {
  margin-left: 5px;
}
</style>
