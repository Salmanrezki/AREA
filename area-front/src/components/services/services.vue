<template>
  <v-container>
    <HeaderPage />
    <v-row class="justify-center">
      <v-col cols="12" md="8" class="text-center">
        <h1>Services</h1>
        <div class="modules-menu">
          <div v-for="(moduleData, moduleName) in modules_data_dict" :key="moduleName">
            <v-btn class="module-btn"@click.stop="openSettings(moduleName)" style="cursor: pointer;">
              <v-icon class="menu-status" :color="moduleData.status === 'connected' ? 'green' : '#a11'">
                mdi-circle
              </v-icon>
              {{ moduleName }}
              <v-icon small class="Setting">@click.stop="openSettings(moduleName)" style="cursor: pointer;">
                mdi-cog
              </v-icon>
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
                <v-btn color="red" @click="disconnectGmail" class="Disconnect">Déconnecter</v-btn>
              </template>
              <template v-else>
                <FileParserPage />
              </template>
              <!-- Vérification si le module sélectionné est "discord" -->
            </template>
            <template v-if="selectedModule === 'discord'">
              <template v-if="modules_data_dict['discord'].status === 'connected'">
                <v-btn color="red" @click="disconnectDiscord" class="Disconnect">Déconnecter</v-btn>
              </template>
              <DiscordParserPage />
            </template>
            <!-- Vérification si le module sélectionné est "Spotify" -->
            <template v-if="selectedModule === 'spotify'">
              <template v-if="modules_data_dict['spotify'].status === 'connected'">
                <v-btn color="red" @click="disconnectSpotify" class="Disconnect">Déconnecter</v-btn>
              </template>
              <SpotifyParserPage />
            </template>
          <!-- Verification si le module séléctionné est "Calendar" -->
          <template v-if="selectedModule === 'calendar'">
            <template v-if="modules_data_dict['calendar'].status === 'connected'">
              <v-btn color="red" @click="disconnectCalendar" class="Disconnect">Disconnect</v-btn>
            </template>
            <CalendarParserPage />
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
import DiscordParserPage from '../Parser/ParseDiscord.vue';
import SpotifyParserPage from '../Parser/ParseSpotify.vue';
import CalendarParserPage from '../Parser/ParserCalendar.vue';
import axios from 'axios';

export default {
  components: {
    HeaderPage,
    FileParserPage,
    DiscordParserPage,
    SpotifyParserPage,
    CalendarParserPage,
  },
  data() {
    return {
      isReversed: false,
      modules_data_dict: {},
      serverUrl: import.meta.env.VITE_SERVER_URL,
      dialog: false,
      selectedModule: '',
      moduleImageMap: {
        gmail:'../../assets/logos/gmail.png',
        discord:'../../assets/logos/discord.png',
        spotify:'../../assets/logos/spotify.png',
      },
    };
  },
  mounted() {
    this.updateData();
  },
  methods: {
    getmodulesLogo(ModuleName) {
      console.log('ModuleName:', ModuleName);
      console.log('this.moduleImageMap[ModuleName]:', this.moduleImageMap[ModuleName]);
      return this.moduleImageMap[ModuleName];
    },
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
    
    async disconnectDiscord() {
      const token = sessionStorage.getItem('authToken');
      const url = this.serverUrl + '/components/discord/disconnect';

      try {
        await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        this.modules_data_dict['discord'].status = 'disconnected';
        console.log('Discord déconnecté avec succès');
        await this.updateData();
      } catch (error) {
        console.error('Erreur lors de la déconnexion de Discord:', error);
      }
    },

    async disconnectCalendar() {
      const token = sessionStorage.getItem('authToken');
      const url = this.serverUrl + '/components/calendar/disconnect';

      try {
        await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        this.modules_data_dict['calendar'].status = 'disconnected';
        console.log('Calendar déconnecté avec succès');
        await this.updateData();
      } catch (error) {
        console.error('Erreur lors de la déconnexion de Calendar:', error);
      }
    },
    
    async disconnectSpotify() {
      const token = sessionStorage.getItem('authToken');
      const url = this.serverUrl + '/components/spotify/disconnect';

      try {
        await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        this.modules_data_dict['spotify'].status = 'disconnected';
        console.log('Spotify déconnecté avec succès');
        await this.updateData();
      } catch (error) {
        console.error('Erreur lors de la déconnexion de Spotify:', error);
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
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
}

.menu-status {
  position: absolute;
  top: 10px;
  left: 10px;
}

.Setting {
  position: absolute;
  bottom: 10px;
  left: 10px;
}

.module-btn {
  background-color: white;
  color: black;
  width: 100%;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  margin: 5px 0;
}

.Disconnect {
  width: 120px;
  height: 50px;
}

.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.3s ease;
}

.down {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 24px;
}
</style>