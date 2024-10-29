<template>
  <HeaderPage />
  <div class="page">
    <div :class="['container', { 'centered': !selectedProfile }]">
      <div class="profile-card">
        <label class="switch" v-if="selectedProfile">
          <input
            type="checkbox"
            :checked="selectedProfile && selectedProfile.state === 'enable'"
            @change="toggleProfile"
          />
          <span class="slider round"></span>
        </label>
        <select v-model="selectedProfileId" @change="updateSwitchState" class="profile-select">
          <option value="" disabled selected>Selectionner un profil</option>
          <option v-for="profile in profiles" :key="profile.id" :value="profile.id">
            {{ profile.name }}
          </option>
        </select>
        <button @click="addProfile" class="add-button">+</button>
        <button v-if="selectedProfile" @click="removeProfile" class="remove-button">-</button>
      </div>
    </div>
    <div class="advices" v-if="!selectedProfile">
      N'oubliez pas d'activer les services avant de les utiliser.
    </div>

    <div v-if="selectedProfile" class="container">
      <div class="AR-container">
        <div class="action-box" :style="{ height: `${actionHeight}px` }">
          <h3>Action</h3>
          <div class="action-container">
            <div class="action-service">
              <div class="action-icon">
                <v-icon>mdi-lightbulb-on</v-icon>
              </div>
              <div >
                <select v-model="selectedAction">
                  <option disabled value="">Veuillez sélectionner</option>
                  <option v-for="module in filteredModules" :key="module.data" :value="module.data">
                    {{ module.data }}
                  </option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
            <div v-if="selectedAction" class="action">
              <div class="action-icon"></div>
              <div class="action-select">
                <select v-model="selectedActionDetail">
                  <option v-for="action in recupemoduledetails" :key="action.id">
                    {{ action.componentdetailaction.name }}
                  </option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
          </div>

          <div v-if="recupemoduledetails.length && recupemoduledetails[0].componentdetailaction.params.length">
            <div class="params-container">
              <div
                v-for="(param, index) in JSON.parse(recupemoduledetails[0].componentdetailaction.params)"
                :key="index"
                class="param-item"
              >
                <strong>{{ param.name }}</strong>
                <input class="param-input"
                  v-model="params.actions[param.name]"
                  :placeholder="param.name"
                  type="text"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="reaction-box" :style="{ height: `${reactionHeight}px` }">
          <h3>Réaction</h3>
          <div class="reaction-container">
            <div class="reaction-service">
              <div class="action-icon">
                <v-icon>mdi-lightbulb-on</v-icon>
              </div>
              <div>
                <select v-model="selectedReaction">
                  <option disabled value="">Veuillez sélectionner</option>
                  <option v-for="module in filteredModules" :key="module.data">
                    {{ module.data }}
                  </option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
            <div v-if="selectedReaction" class="reaction">
              <div class="reaction-icon"></div>
              <div class="reaction-select">
                <select v-model="selectedReactionDetail">
                  <option v-for="action in recupereactionmoduledetails" :key="action.id">
                    {{ action.componentdetailreaction.name }}
                  </option>
                </select>
              </div>
              <v-icon>mdi-menu-down</v-icon>
            </div>
          </div>
          <div v-if="recupereactionmoduledetails.length && recupereactionmoduledetails[0].componentdetailreaction.params.length">
            <div class="params-container">
              <div
                v-for="(param, index) in JSON.parse(recupereactionmoduledetails[0].componentdetailreaction.params)"
                :key="index"
                class="param-item"
              >
                <strong>{{ param.name }}</strong>
                <input class="param-input"
                  v-model="params.reactions[param.name]"
                  :placeholder="param.name"
                  type="text"
                />
              </div>
            </div>
          </div>
        </div>
        <div v-if="selectedProfile" class="save-button-container">
          <button @click="saveParameters" class="save-button">Sauvegarder</button>
        </div>
      </div>
    </div>
    <v-dialog v-model="showPopup" persistent max-width="400px">
      <v-card>
        <v-card-text>{{ popupMessage }}</v-card-text>
        <v-card-actions>
          <v-btn color="primary" text @click="closePopup">OK</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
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
      actionHeight: 200,
      reactionHeight: 200,
      selectedOption: "",
      selectedProfileId: null,
      selectedAction: "",
      selectedActionDetail: "",
      selectedReaction: "",
      selectedReactionDetail : "",
      profiles: [],
      modules: [],
      modules_data_dict: {},
      params: {
        "actions": {},
        "reactions": {},
      },
      serverUrl: import.meta.env.VITE_SERVER_URL,
      showPopup: false,
      popupMessage: '',
    };
  },
  mounted() {
    this.getProfile();
    this.updateData();
  },
  computed: {
    selectedProfile() {
      return this.profiles.find(profile => profile.id === this.selectedProfileId);
    },
    filteredModules() {
      return Object.values(this.modules_data_dict).filter(module => module.status === "connected");
    },
    recupemoduledetails() {
      const data = Object.values(this.modules_data_dict).filter(module => module.data === this.selectedAction);

      if (data.length && data[0].componentdetailaction.params)
        this.actionHeight = 200 + 65 * JSON.parse(data[0].componentdetailaction.params).length;

      return data;
    },
    recupereactionmoduledetails() {
      const objects = Object.values(this.modules_data_dict).filter(module => module.data === this.selectedReaction); 
      if (objects.length && objects[0].componentdetailreaction.params)
        this.reactionHeight = 200 + 65 * JSON.parse(objects[0].componentdetailreaction.params).length;
      return objects;
    },
  },
  methods: {
    showPopupMessage(message) {
      this.popupMessage = message;
      this.showPopup = true;
    },
    closePopup() {
      this.showPopup = false;
    },
    loadProfileDetails() {
      const selectedProfile = this.selectedProfile;
      if (selectedProfile) {
        if (selectedProfile.actions[0][0].type === "action") {
          this.selectedAction = selectedProfile.actions[0][0].component;
          this.selectedReaction = selectedProfile.actions[1][0].component;
          this.selectedActionDetail = selectedProfile.actions[0][0].name;
          this.selectedReactionDetail = selectedProfile.actions[1][0].name;
        }
        if (selectedProfile.actions[0][0].type === "reaction") {
          this.selectedAction = selectedProfile.actions[1][0].component;
          this.selectedReaction = selectedProfile.actions[0][0].component;
          this.selectedActionDetail = selectedProfile.actions[1][0].name;
          this.selectedReactionDetail = selectedProfile.actions[0][0].name;
        }

        this.$nextTick(() => {
          console.log('Mise à jour terminée');
        });
      }
    },
    async getallaction() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getAllAction';
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        return response.data;
      } catch (error) {
        console.error(error);
      }
    },
    async saveParameters() {
      if (this.selectedProfile) {
        const profileName = this.selectedProfile.name;
        const action = this.selectedAction || 'none';
        const actionDetail = this.selectedActionDetail || 'none'; // Adjust this based on your action selection
        const reaction = this.selectedReaction || 'none';
        const reactionDetail = this.selectedReactionDetail || 'none'; // Adjust this based on your reaction selection

        const allaction = await this.getallaction();
        var actionid, reactionid;

        for (let i = 0; i < allaction.length; i++) {
          if (action === allaction[i].component && actionDetail === allaction[i].name) {
            console.log("Action déjà existante, supprimant la précédente");
            console.log("allaction[i].id ->", allaction[i].id);
            actionid = allaction[i].id;
          }
          if (reaction === allaction[i].component && reactionDetail === allaction[i].name) {
            console.log("Réaction déjà existante, supprimant la précédente");
            reactionid = allaction[i].id;
          }
        }
        try {
          const token = sessionStorage.getItem('authToken');
          const url = this.serverUrl + '/setActionReaction';
          const dataToSend = [
            { name: profileName },
            { action_id: "1", component: actionid, params: JSON.stringify(this.params.actions) },
            { action_id: "2", component: reactionid, params: JSON.stringify(this.params.reactions) },
            { link: {"1": ["2"]}}
          ];
          console.log("dataToSend ->", dataToSend);
          const response = await axios.post(url, dataToSend, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
          console.log(response.data);
        } catch (error) {
          console.error(error);
        }
        this.showPopupMessage(`Paramètres enregistrés pour le profil "${profileName}".`);
      } else {
        console.log("Aucun profil sélectionné pour enregistrer les paramètres.");
      }
    },
    addProfile() {
      const newProfileId = this.profiles.length + 1;
      const newProfileName = `Profil ${newProfileId}`;
      this.profiles.push({ id: newProfileId, name: newProfileName, state: 'enable' });
      this.selectedProfileId = newProfileId;
      this.selectedAction = "";
      this.selectedReaction = "";
      console.log(`${newProfileName} ajouté et activé.`);
    },
    async removeProfile() {
      const profilename = this.selectedProfile.name;
      // message de confirmation
      if (window.confirm(`Êtes-vous sur de vouloir supprimer le profil "${profilename}"?`)) {
        const indexToRemove = this.profiles.findIndex(profile => profile.id === this.selectedProfileId);
        if (indexToRemove > -1) {
          this.profiles.splice(indexToRemove, 1);
          if (this.selectedProfileId === this.profiles.length) {
            this.selectedProfileId = this.profiles.length > 0? this.profiles[this.profiles.length - 1].id : null;
          }
        }
      }
      try {
          const token = sessionStorage.getItem('authToken');
          const url = this.serverUrl + '/removeActionReaction';
          const dataToSend = { name : profilename };
          await axios.post(url, dataToSend, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
          this.showPopupMessage(`Profil "${profilename}" supprimé.`);
        } catch (error) {
        }
    },
    updateSwitchState() {
      if (this.selectedProfile) {
        console.log(`${this.selectedProfile.name} est actuellement ${this.selectedProfile.state}.`);
      }
      this.loadProfileDetails();
    },
    async enableActionReaction(name) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/enableActionReaction';
        const response = await axios.post(url, {
          name: name,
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
    async disableActionReaction(name) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/disableActionReaction';
        const response = await axios.post(url, {
          name: name,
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
    toggleProfile() {
      if (this.selectedProfile) {
        this.selectedProfile.state = this.selectedProfile.state === 'enable' ? 'disable' : 'enable';
        console.log(`${this.selectedProfile.name} ${this.selectedProfile.state}`);
        if (this.selectedProfile.state === 'enable') {
          this.enableActionReaction(this.selectedProfile.name);
        } else {
          this.disableActionReaction(this.selectedProfile.name);
        }
      } else {
        console.log("Aucun profil sélectionné.");
      }
    },
    async getComponentDetail(component) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components/' + component;
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("Component detail:", response.data);
        return response.data;
      } catch (error) {
        console.error('Error fetching component detail:', error);
        return null;
      }
    },
    async updateData() {
      this.modules = await this.getComponents();

      for (let component of this.modules) {
        const status = await this.getComponentStatus(component);
        const componentdetail = await this.getComponentDetail(component);
        // console.log(component);
        // console.log("Modules data dict:", this.modules_data_dict[component].componentdetail[0].type);
        for (let i = 0; i < componentdetail.length; i++) {
          if (componentdetail[i].type === 'action')
            var componentdetailaction = componentdetail[i];
          else if (componentdetail[i].type === 'reaction')
            var componentdetailreaction = componentdetail[i];
        }
        // const componentdetailaction = (componentdetail[0].type === 'action') ? componentdetail : null;
        // const componentdetailreaction = (componentdetail[0].type === 'reaction') ? componentdetail : null;
        this.modules_data_dict[component] = {
          data: component,
          status: status,
          componentdetailaction: componentdetailaction,
          componentdetailreaction: componentdetailreaction,
        };
        console.log("Modules data dict:", this.modules_data_dict[component]);
      }
      this.loadProfileDetails();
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
        console.log(response.data);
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
        return response.data.message;
      } catch (error) {
          console.error('Error fetching component status:', error);
          return null;
      }
    },
    async getActionDetails(actionId) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getAction';
        
        const response = await axios.post(url, {
          actionId: actionId
        }, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });
        
        return response.data; // Return the action details
      } catch (error) {
        console.error("Error fetching action details:", error);
        return null; // Return null if there's an error
      }
    },
    async getProfile() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getAllActionReaction';
        const response = await axios.post(url, null, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        const profiles = response.data;
        this.profiles = [];

        for (let profile of profiles) {
          const profileData = {
            id: profile.id,
            name: profile.name,
            state: (profile.enable === 1) ? 'enable' : 'disable',
            actions: [] // Initialize an array to store actions
          };
          // Loop through the assignments to fetch action details
          let it = 0;
          for (let assignment of profile.assignments) {
            it++;
            const actionDetail = await this.getActionDetails(assignment.action_id);
            profileData.actions.push(actionDetail);
            if (assignment.params == undefined)
              continue;
            let params = JSON.parse(assignment.params);
            console.log("---->", params);
            for (let key in params) {
              console.log("key:", key);
              if  (it == 1)
                this.params.actions[key] = params[key];
              else
                this.params.reactions[key] = params[key];
              // this.params[assignment.type][key] = params[key];
            }
          }

          this.profiles.push(profileData); // Add the constructed profile to the profiles array
        }

        console.log("Profiles:", this.profiles);
        // if (this.profiles.length > 0) {
        //   this.selectedProfileId = this.profiles[0].id;
        // }
        return response.data;
      } catch (error) {
        console.error("Error fetching profiles:", error);
        return null;
      }
    }
  }
}
</script>

<style scoped>

.params-container {
  padding-top: 125px;
  width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.param-input {
  padding: 5px;
  border: 1px solid #ccc;
  background-color: white;
  border-radius: 5px;
  /* width: 100%; */
}

.param-item {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  margin-top: 10px;
  border-radius: 5px;
  background-color: #e8e8e8;

  strong {
    margin-left: 10px;
    align-self: center;
  }
  input {
    border-radius: 4px;
    width: 70%;
  }
}

.save-button-container {
  padding: 0;
  margin: 0;
  margin-top: 20px;
}

.save-button {
  font-size: 20px;
  background-color: #6373ed;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 20px;
  width: 100%;
  cursor: pointer;
  transition: all 0.5s ease-in-out;
  border: 2px solid #6373ed;
  font-weight: bold;
}

.save-button:hover {
  width: 80%;
  transition: all 0.25s ease-in-out;
  background-color: #ffffff;
  color: #6373ed;
}

.advices {
  margin-top: 20px;
  justify-self: center;
  text-align: center;
  width: 100%;
  font-size: 16px;
  color: #6373ed;
}

.container.centered {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 400px;
  transition: all 0.5s ease-in-out;
}

.action-service-select select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
}

.container {
  padding-top: 20px;
  display: block;
  transition: all 0.5s ease-in-out;
}

.profile-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: lightgray;
  padding: 10px;
  border-radius: 8px;
  width: 350px;
  margin-top: 20px;
}

.profile-select {
  flex-grow: 1;
  margin-right: 10px;
  padding: 5px;
  font-size: 14px;
  background-color: rgb(225, 223, 223);
}

.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 20px;
  margin-right: 10px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 34px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 4px;
  bottom: 2px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #6373ed;
}

input:checked + .slider:before {
  transform: translateX(18px);
}

/* Style du bouton "+" */
.add-button {
  background-color: #6373ed;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}

.add-button:hover {
  background-color: #6373ed;
}

.remove-button {
  background-color: #6373ed;
  color: white;
  border: none;
  margin-left: 5px;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}

.add-button:hover {
  background-color: #6373ed;
}

.page {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #eeeeee;
}

select option {
  color: #42a5f5;
  text-align: center;
}

.AR-container {
  margin-left: auto;
  margin-right: auto;
  width: 50%;
  display: block;
  text-align: center;
}

.reaction-box, .action-box {
  background-color: white;
  width: 100%;
  height: 200px;
  border-radius: 10px;
  position: relative;
}

.action-box {
  background-color: #6373ed;
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 40px),
    50% 100%,
    0 calc(100% - 40px));
}

.action-box .params-container .param-item {
  background-color: #909cf3;
  color: white;
}

.reaction-box {
  margin-top: -25px;
  clip-path: polygon(0 0, 50% 40px, 100% 0, 100% 100%, 0 100%);
}

.reaction-box h3, .action-box h3 {
  position: absolute;
  margin-left: 20px;
  font-weight: 500;
  font-size: 24px;
  color: rgb(87, 87, 87);
}

.reaction-box h3 {
  bottom: 10px;
}

.action-box h3 {
  margin-top: 15px;
  color: white;
}

.action-service, .action, .reaction-service, .reaction {
  border-radius: 5px;
  display: flex;
  background-color: white;
  align-items: center;
  padding: 10px;
}

.action {
  background-color: #f8f8f8;
}

.action-container, .reaction-container {
  padding: 2px;
  gap: 20px;
  position: absolute;
  top: 100px;
  left: 50%;
  display: flex;
  transform: translate(-50%, -50%);
  font-size: 18px;
}

.reaction-service {
  color: white;
  background-color: #6373ed;
}

.reaction {
  color: white;
  background-color: #7a87eb;
}

.reaction-container select {
  color: white;
}

</style>
