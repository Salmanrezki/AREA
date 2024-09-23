<template>
    <div>
      <HeaderPage />
      <v-container>
        <h1>User Profile</h1>
      </v-container>
    </div>
  </template>
  
  <script>
  import HeaderPage from '../header.vue';
  
  export default {
    name: 'ProfilePage',
    components: {
      HeaderPage,
    },
  }
  </script>
  
  <style scoped>
  </style>
  