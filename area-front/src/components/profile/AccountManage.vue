<template>
    <v-container class="account-settings">
      <HeaderPage />
  
      <v-row>
        <v-col cols="12">
          <h2 class="text-center">Paramètre du compte</h2>
        </v-col>
      </v-row>
      <!-- Modification de l'email -->
      <v-row class="setting">
        <v-col cols="12" md="6">
          <v-text-field
            label="Email"
            v-model="user.email"
            :readonly="!editMode.email"
            placeholder="Votre nouvel email"
            outlined
          />
        </v-col>
        <v-col cols="12" md="6">
          <v-btn @click="toggleEdit('email')" color="primary">
            {{ editMode.email ? 'Enregistrer' : 'Modifier' }}
          </v-btn>
        </v-col>
      </v-row>

    <!-- Modification du mot de passe -->
    <v-row class="setting">
      <v-col cols="12" md="6">
        <v-text-field
          :type="showPassword ? 'text' : 'password'"
          label="Mot de passe actuel"
          v-model="user.actualPassword"
          placeholder="Votre mot de passe actuel"
          outlined
          append-icon="mdi-eye"
          @click:append="togglePasswordVisibility"
        />
      </v-col>
      <v-col cols="12" md="6">
        <v-text-field
          :type="showPassword ? 'text' : 'password'"
          label="Nouveau mot de passe"
          v-model="user.password"
          placeholder="Nouveau mot de passe"
          outlined
          append-icon="mdi-eye"
          @click:append="togglePasswordVisibility"
        />
      </v-col>
      <v-col cols="12" md="6">
        <v-text-field
          :type="showConfirmPassword ? 'text' : 'password'"
          label="Confirmer le mot de passe"
          v-model="user.confirmPassword"
          placeholder="Confirmer le mot de passe"
          outlined
          append-icon="mdi-eye"
          @click:append="toggleConfirmPasswordVisibility"
        />
      </v-col>
      <v-col cols="12" class="text-left">
        <v-btn @click="updateField('password')" color="primary">
          Enregistrer
        </v-btn>
      </v-col>
    </v-row>
  
      <!-- Modification du nom -->
      <v-row class="setting">
        <v-col cols="12" md="6">
          <v-text-field 
            label="Nom"
            v-model="user.name"
            :readonly="!editMode.name"
            placeholder="Votre nom"
            outlined
          />
        </v-col>
        <v-col cols="12" md="6">
          <v-btn @click="toggleEdit('name')" color="primary">
            {{ editMode.name ? 'Enregistrer' : 'Modifier' }}
          </v-btn>
        </v-col>
      </v-row>
  
      <!-- Retour au tableau de bord -->
      <v-row>
        <v-col cols="12">
          <v-btn @click="returnDashboard" color="primary" block>
            Retour au tableau de bord
          </v-btn>
        </v-col>
      </v-row>
  
      <!-- Supprimer le compte -->
      <v-row>
        <v-col cols="12" class="text-right">
          <v-btn text @click="toggleEdit('deleteAccount')" color="red">
            Supprimer le compte
          </v-btn>
        </v-col>
      </v-row>
  
      <!-- Popup de confirmation -->
      <v-dialog v-model="showPopup" persistent max-width="400px">
        <v-card>
          <v-card-text>{{ popupMessage }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" text @click="closePopup">OK</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </template>

<script>
import HeaderPage from '../header.vue';
import axios from 'axios';
import bcrypt from 'bcryptjs';

export default {
  components: {
    HeaderPage,
  },
  data() {
    return {
      user: {
        email: '',
        actualPassword: '',
        password: '',
        confirmPassword: '',
        name: '',
        gender: 'male',
        job: ''
      },
      info: {
        username: '',
        email: '',
      },
      editMode: {
        email: false,
        password: false,
        name: false,
        gender: false,
        job: false
      },
      showPassword: false,
      showConfirmPassword: false,
      showPopup: false,
      popupMessage: '',
      serverUrl: import.meta.env.VITE_SERVER_URL,
    };
  },
  methods: {
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    toggleConfirmPasswordVisibility() {
      this.showConfirmPassword = !this.showConfirmPassword;
    },
    toggleEdit(field) {
      if (this.editMode[field]) {
        if (field === 'email' && this.user.email === this.info.email) {
          this.showPopupMessage("Votre email n'a pas changé.");
          return;
        }
        if (field === 'name' && this.user.name === this.info.username) {
          this.showPopupMessage("Votre nom n'a pas changé.");
          return;
        }
        this.updateField(field);
      }
      this.editMode[field] = !this.editMode[field];
    },
    async updatePassword() {
      if (!this.user.actualPassword || !this.user.password || !this.user.confirmPassword) {
        this.showPopupMessage("Veuillez remplir tous les champs.");
        return;
      }
      if (this.user.password !== this.user.confirmPassword) {
        this.showPopupMessage("Les mots de passe ne correspondent pas.");
        return;
      }
      if (this.user.password.length < 6) {
        this.showPopupMessage("Le mot de passe doit contenir au moins 6 caractères.");
        return;
      }
      try {
        const token = sessionStorage.getItem('authToken');
        const hashedPassword = await bcrypt.hash(this.user.password, 10);
        const url = this.serverUrl + '/user/updatePassword';
        const data = {
            actualpassword: this.user.actualPassword,
            Newpassword: hashedPassword
        };
        const response = await axios.post(url, data, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
        });
        if (response.data.error) {
            this.showPopupMessage(response.data.error);
        } else {
            this.showPopupMessage('Votre mot de passe a été mis à jour.');
        }
      } catch (error) {
          console.error('Error during password update:', error);
          this.showPopupMessage("Une erreur est survenue. Veuillez réessayer.");
      }
    },
    async updateName() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/user/updateName';
        const data = {
            newName: this.user.name
        };
        const response = await axios.post(url, data, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
        });
        if (response.data.error) {
            this.showPopupMessage(response.data.error);
        } else {
            this.showPopupMessage('Votre nom a été mis à jour.');
        }
      } catch (error) {
          console.error('Error during name update:', error);
          this.showPopupMessage("Une erreur est survenue. Veuillez réessayer.");
      }
    },
    async updateEmail() {
      const token = sessionStorage.getItem('authToken');
      const url = this.serverUrl + '/user/updateEmail';
      const data = {
          newEmail: this.user.email
      };

      try {
          const response = await axios.post(url, data, {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              },
          });
          if (response.data.token) {
              sessionStorage.setItem('authToken', response.data.token);
          }
          this.showPopupMessage('Votre email a été mis à jour.');
      } catch (error) {
          console.error('Error during email update:', error);
          this.showPopupMessage("Une erreur est survenue. Veuillez réessayer.");
      }
    },
    async deleteAcount() {
      try  {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/eraseAccount';
        const response = await axios.get(url, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
      } catch (error) {
        console.error('Error during name update:', error);
        this.showPopupMessage("Une erreur est survenue. Veuillez réessayer.");
      }
    },
    updateField(field) {
      if (field === 'password') {
        this.updatePassword();
      } else if (field === 'name') {
        this.updateName();
      } else if (field === 'email') {
        this.updateEmail();
      } else if (field === 'deleteAccount') {
        if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
          this.deleteAcount();
          this.showPopupMessage('Votre compte a été supprimé.');
          this.$router.push('/');
        }
      }
    },
    returnDashboard() {
      this.$router.push('/dashboard');
    },
    showPopupMessage(message) {
      this.popupMessage = message;
      this.showPopup = true;
    },
    closePopup() {
      this.showPopup = false;
    }
  },
  async mounted(){
    try {
        const token = sessionStorage.getItem('authToken');
        const response = await axios.get(this.serverUrl + '/user', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const userData = response.data.userInfo[0];
        this.user.name = userData.name;
        this.user.email = userData.email;
      } catch (error) {
        console.error('Error fetching user info:', error);
      }
  }
};
</script>

<style scoped>
.account-settings {
  max-width: 700px;
  margin: 50px auto;
  padding: 30px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  background-color: #f9f9f9;
  position: relative;
  margin-top: 120px;
}

.account-settings h2 {
  text-align: center;
  margin-bottom: 20px;
  font-family: 'Arial', sans-serif;
  color: #333;
}

.setting {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}

.setting label {
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
}

.input-group {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.input-group input,
.input-group select {
  flex: 1;
  padding: 10px;
  margin-right: 10px;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}

.edit-button {
  padding: 5px 10px;
  background-color: #e73832;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-left: auto;
}

.edit-button:hover {
  background-color: #e73832;
}

.edit-button-return {
  display: block;
  width: 100%;
  background-color: #e73832;
  color: white;
  border: none;
  padding: 15px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 16px;
  margin-top: 30px;
}

.delete-account-text {
  display: inline-block;
  font-size: 0.9rem;
  color: red;
  cursor: pointer;
  text-align: right;
  margin-top: 10px;
  margin-left: auto;
}

.delete-account-text:hover {
  color: white;
  background-color: red;
  padding: 2px;
  border-radius: 4px;
}

.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.popup button {
  padding: 8px 16px;
  margin-top: 10px;
  background-color: #e73832;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.popup button:hover {
  background-color: #e73832;
}

@media (max-width: 768px) {
  .input-group {
      flex-direction: column;
      align-items: stretch;
  }

  .input-group input,
  .input-group select {
      margin-right: 0;
      margin-bottom: 10px;
  }

  .edit-button {
      margin-left: 0;
      margin-top: 10px;
  }

  .edit-button-return {
      padding: 12px;
      margin-top: 14px;
  }

  .delete-account-text {
      margin-top: 20px;
      text-align: center;
      margin-top: 20px;
  }
  
}
</style>