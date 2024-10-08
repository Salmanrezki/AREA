<template>
  <v-app-bar app color="primary" dark>
    <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
    <v-spacer></v-spacer>
    <div class="d-flex justify-center centered-buttons">
      <v-btn text @click="goToDashboard" class="mx-2">
        <v-icon left>mdi-view-dashboard</v-icon>
        Dashboard
      </v-btn>
      <v-btn text @click="goToActionsReactions" class="mx-2">
        <v-icon left>mdi-gesture-tap</v-icon>
        Actions & Reactions
      </v-btn>
      <v-menu>
        <template v-slot:activator="{ on }">
          <v-btn @click="goToServices" class="mx-2" v-on="on">
            Services
          </v-btn>
        </template>
      </v-menu>
      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn color="white" v-bind="props" class="mx-2">
            <v-icon left>mdi-account-circle</v-icon>
            Profile
            <v-icon right>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item @click="goToAccountManagement">
            <v-list-item-title>Account Management</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToAbout">
            <v-list-item-title>About</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToPrivatiePolicies">
            <v-list-item-title>Privatie Policies</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToContact">
            <v-list-item-title>Contact</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>
    <v-spacer></v-spacer>
    <v-btn text @click="logout" class="mx-2">
      <v-icon>mdi-logout</v-icon>
      Logout
    </v-btn>
  </v-app-bar>
</template>

<script>
import logo from '../assets/areaconnectlogo.png';
export default {
  name: 'HeaderPage',
  data() {
    return {
      logo,
    };
  },
  methods: {
    goToDashboard() {
      this.$router.push('/dashboard');
    },
    goToActionsReactions() {
      this.$router.push('/action-reaction');
    },
    goToServices() {
      this.$router.push('/services');
    },
    goToAbout() {
      this.$router.push('/about');
    },
    goToAccountManagement() {
      this.$router.push('/account-management');
    },
    goToContact() {
      this.$router.push('/contact');
    },
    goToPrivatiePolicies() {
      this.$router.push('/privatie-policies');
    },
    logout() {
      this.$router.push('/');
    },
  },
}
</script>

<style scoped>
.centered-buttons {
  width: 50%;
}

.d-flex {
  display: flex;
}

.justify-center {
  justify-content: center;
}
</style>
