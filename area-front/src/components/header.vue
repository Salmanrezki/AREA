<template>
  <v-app-bar app color="primary" dark>
    <v-toolbar-title>AREA PROJECT</v-toolbar-title>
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
      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn color="secondary" v-bind="props" class="mx-2">
            <v-icon left>mdi-account-circle</v-icon>
            Profile
            <v-icon right>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item @click="goToProfileOverview">
            <v-list-item-title>Profile Overview</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToContact">
            <v-list-item-title>Contact</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToAccountManagement">
            <v-list-item-title>Account Management</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToAbout">
            <v-list-item-title>About</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToPrivatiePolicies">
            <v-list-item-title>Privatie Policies</v-list-item-title>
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
export default {
  name: 'HeaderPage',
  methods: {
    goToDashboard() {
      this.$router.push('/dashboard');
    },
    goToActionsReactions() {
      this.$router.push('/action-reaction');
    },
    goToProfileOverview() {
      this.$router.push('/profile');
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
