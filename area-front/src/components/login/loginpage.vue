<template>
  <BackgroundComponent>
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" md="4">
        <LoginForm @login="handleLogin" />
      </v-col>
    </v-row>
  </BackgroundComponent>
</template>

<script>
import BackgroundComponent from './backgroundloginpage.vue';
import LoginForm from './formloginpage.vue';

export default {
  name: 'LoginPage',
  components: {
    BackgroundComponent,
    LoginForm,
  },
  methods: {
    handleLogin(credentials) {
      alert(`Email: ${credentials.email}, Password: ${credentials.password}`);
    },
  },
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
</style>
