<template>
  <v-app-bar app color="primary" dark>
    <v-app-bar-nav-icon @click="drawer = !drawer" class="hidden-md-and-up"></v-app-bar-nav-icon>
    <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
    <v-spacer></v-spacer>
    <div class="d-none d-md-flex justify-center centered-buttons">
      <v-btn text @click="goToDashboard" class="mx-2">
        <v-icon left>mdi-view-dashboard</v-icon>
        Dashboard
      </v-btn>
      <v-btn text @click="goToActionsReactions" class="mx-2">
        <v-icon left>mdi-gesture-tap</v-icon>
        Actions & Reactions
      </v-btn>
      <v-btn text @click="goToServices" class="mx-2">
        <v-icon left>mdi-gesture-tap</v-icon>
        Services
      </v-btn>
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
            <v-list-item-title>Privacy Policies</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToContact">
            <v-list-item-title>Contact</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>
    <v-spacer></v-spacer>
    <v-btn text @click="logout" class="mx-2 d-none d-md-flex">
      <v-icon>mdi-logout</v-icon>
      Logout
    </v-btn>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary app>
    <v-list>
      <v-list-item @click="goToDashboard">
        <v-list-item-icon><v-icon>mdi-view-dashboard</v-icon></v-list-item-icon>
        <v-list-item-title>Dashboard</v-list-item-title>
      </v-list-item>
      <v-list-item @click="goToActionsReactions">
        <v-list-item-icon><v-icon>mdi-gesture-tap</v-icon></v-list-item-icon>
        <v-list-item-title>Actions & Reactions</v-list-item-title>
      </v-list-item>
      <v-list-item @click="goToServices">
        <v-list-item-icon><v-icon>mdi-cog</v-icon></v-list-item-icon>
        <v-list-item-title>Services</v-list-item-title>
      </v-list-item>
      <v-list-group prepend-icon="mdi-account-circle">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <v-list-item-title>Profil</v-list-item-title>
          </v-list-item>
        </template>
        <v-list-item @click="goToAccountManagement">
          <v-list-item-icon><v-icon>mdi-account-cog</v-icon></v-list-item-icon>
          <v-list-item-title>Account Management</v-list-item-title>
        </v-list-item>
        <v-list-item @click="goToAbout">
          <v-list-item-icon><v-icon>mdi-information</v-icon></v-list-item-icon>
          <v-list-item-title>About</v-list-item-title>
        </v-list-item>
        <v-list-item @click="goToPrivatiePolicies">
          <v-list-item-icon><v-icon>mdi-shield-account</v-icon></v-list-item-icon>
          <v-list-item-title>Privacy Policies</v-list-item-title>
        </v-list-item>
        <v-list-item @click="goToContact">
          <v-list-item-icon><v-icon>mdi-email</v-icon></v-list-item-icon>
          <v-list-item-title>Contact</v-list-item-title>
        </v-list-item>
      </v-list-group>
      <v-list-item @click="logout">
        <v-list-item-icon><v-icon>mdi-logout</v-icon></v-list-item-icon>
        <v-list-item-title>Logout</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
import logo from '../assets/areaconnectlogo.png';

export default {
  name: 'HeaderPage',
  data() {
    return {
      logo,
      drawer: false,
    };
  },
  methods: {
    goToDashboard() {
      this.$router.push('/dashboard');
      this.drawer = false;
    },
    goToActionsReactions() {
      this.$router.push('/action-reaction');
      this.drawer = false;
    },
    goToServices() {
      this.$router.push('/services');
      this.drawer = false;
    },
    goToAbout() {
      this.$router.push('/about');
      this.drawer = false;
    },
    goToAccountManagement() {
      this.$router.push('/account-management');
      this.drawer = false;
    },
    goToContact() {
      this.$router.push('/contact');
      this.drawer = false;
    },
    goToPrivatiePolicies() {
      this.$router.push('/privacy-policies');
      this.drawer = false;
    },
    logout() {
      this.$router.push('/');
      this.drawer = false;
    },
  },
}
</script>

<style scoped>
.centered-buttons {
  width: 50%;
}

@media (max-width: 960px) {
  .centered-buttons {
    width: 100%;
  }
}
</style>