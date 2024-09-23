<template>
    <v-card>
      <h1 class="display-1 text-center">AREA CONNECT</h1>
      <v-card-title class="text-h5 text-center justify-center">Login</v-card-title>
      <v-card-text>
        <v-text-field v-model="email" label="Email" outlined required></v-text-field>
        <v-text-field v-model="password" label="Password" type="password" outlined required></v-text-field>
      </v-card-text>
      <v-card-actions class="justify-center">
        <v-btn color="primary" @click="handleLogin">Login</v-btn>
      </v-card-actions>
    </v-card>
  </template>
  
  <script>
  export default {
    name: 'LoginForm',
    data() {
      return {
        email: '',
        password: '',
      };
    },
    methods: {
      handleLogin() {
        this.$emit('login', { email: this.email, password: this.password });
      },
    },
  }
  </script>
  