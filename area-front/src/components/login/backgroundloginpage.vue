<template>
    <v-container fluid class="background">
      <slot></slot>
    </v-container>
  </template>
  
  <style scoped>
  .background {
    background-color: #3f259b;
    min-height: 100vh;
  }
  </style>
  
  <script>
  export default {
    name: 'BackgroundComponent',
  }
  </script>
  