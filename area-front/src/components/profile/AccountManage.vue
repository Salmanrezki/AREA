<template>
  <div class="account-settings">
    <HeaderPage />
    <h2>Paramètre du compte</h2>
    <!-- Modification de l'email -->
    <div class="setting">
      <label for="email">Email:</label>
      <div class="input-group">
        <input type="email" v-model="user.email" :readonly="!editMode.email" placeholder="Votre nouvel email" />
        <button @click="toggleEdit('email')" class="edit-button">
          {{ editMode.email ? 'Enregistrer' : 'Modifier' }}
        </button>
      </div>
    </div>

    <!-- Modification du mot de passe -->
    <div class="setting">
      <label for="password">Mot de passe:</label>
      <div class="input-group">
        <input type="password" v-model="user.password" :readonly="!editMode.password" placeholder="Nouveau mot de passe" />
      </div>
      <div class="input-group">
        <input type="password" v-model="user.confirmPassword" :readonly="!editMode.password" placeholder="Confirmer le mot de passe" />
      </div>
      <button @click="toggleEdit('password')" class="edit-button">
        {{ editMode.password ? 'Enregistrer' : 'Modifier' }}
      </button>
    </div>
    
    <!-- Modification du nom -->
    <div class="setting">
      <label for="name">Nom:</label>
      <div class="input-group">
        <input type="text" v-model="user.name" :readonly="!editMode.name" placeholder="Votre nom" />
        <button @click="toggleEdit('name')" class="edit-button">
          {{ editMode.name ? 'Enregistrer' : 'Modifier' }}
        </button>
      </div>
    </div>
    
    <!-- Modification du genre -->
    <div class="setting">
      <label for="gender">Genre:</label>
      <div class="input-group">
        <select v-model="user.gender" :disabled="!editMode.gender">
          <option value="male">Homme</option>
          <option value="female">Femme</option>
          <option value="other">Autre</option>
        </select>
        <button @click="toggleEdit('gender')" class="edit-button">
          {{ editMode.gender ? 'Enregistrer' : 'Modifier' }}
        </button>
      </div>
    </div>
    
    <!-- Modification du travail -->
    <div class="setting">
      <label for="job">Travail:</label>
      <div class="input-group">
        <input type="text" v-model="user.job" :readonly="!editMode.job" placeholder="Votre travail" />
        <button @click="toggleEdit('job')" class="edit-button">
          {{ editMode.job ? 'Enregistrer' : 'Modifier' }}
        </button>
      </div>
    </div>

    <!-- Retour au tableau de bord -->
    <button @click="returnDashboard" class="edit-button-return">Retour au tableau de bord</button>

    <!-- Texte cliquable pour supprimer le compte -->
    <div class="delete-account-text" @click="deleteAccount">Supprimer le compte</div>
  </div>

  <!-- Popup de confirmation -->
  <div v-if="showPopup" class="popup-overlay">
    <div class="popup">
      <p>{{ popupMessage }}</p>
      <button @click="closePopup">OK</button>
    </div>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';
export default {
  components: {
    HeaderPage,
  },
  data() {
    return {
      user: {
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        gender: 'male',
        job: ''
      },
      editMode: {
        email: false,
        password: false,
        name: false,
        gender: false,
        job: false
      },
      showPopup: false,
      popupMessage: ''
    };
  },
  methods: {
    toggleEdit(field) {
      if (this.editMode[field]) {
        // Vérifie si les mots de passe correspondent lors de la modification
        if (field === 'password' && this.user.password !== this.user.confirmPassword) {
          this.showPopupMessage("Les mots de passe ne correspondent pas.");
          return;
        }
        this.updateField(field);
      }
      this.editMode[field] = !this.editMode[field];
    },
    updateField(field) {
      // Logique pour mettre à jour une information du compte
      console.log(`Information "${field}" mise à jour:`, this.user[field]);
      this.showPopupMessage(`Votre ${field} a été mis à jour.`);
    },
    returnDashboard() {
      this.$router.push('/dashboard');
    },
    deleteAccount() {
      // Logique pour supprimer le compte
      if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
        console.log('Compte supprimé.');
        this.showPopupMessage('Votre compte a été supprimé.');
      }
    },
    showPopupMessage(message) {
      this.popupMessage = message;
      this.showPopup = true;
    },
    closePopup() {
      this.showPopup = false;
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