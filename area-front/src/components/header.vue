<template>
  <v-app-bar app>
    <v-toolbar-title>AREA PROJECT</v-toolbar-title>
    <v-spacer></v-spacer>
    <div class="d-flex justify-center centered-buttons">
      <v-btn text @click="goToDashboard">Dashboard</v-btn>
      <v-btn text @click="goToActionsReactions">Actions & Reactions</v-btn>
      <v-btn text @click="goToProfile">Profile</v-btn>
    </div>
    <v-spacer></v-spacer>
    <v-btn text @click="logout">Logout</v-btn>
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
    goToProfile() {
      this.$router.push('/profile');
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
