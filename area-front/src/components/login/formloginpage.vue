<template>
  <div>
    <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
    <v-card class="mx-auto pa-12 pb-8" elevation="8" max-width="448" rounded="lg">
      <div class="text-subtitle-1 text-medium-emphasis">Account</div>
      <v-text-field
        v-model="email"
        density="compact"
        placeholder="Email address"
        prepend-inner-icon="mdi-email-outline"
        variant="outlined"
      >
      </v-text-field>
      <div class="text-subtitle-1 text-medium-emphasis d-flex align-center justify-space-between">Password</div>
      <v-text-field
        v-model="password"
        :type="visible ? 'text' : 'password'"
        density="compact"
        placeholder="Enter your password"
        prepend-inner-icon="mdi-lock-outline"
        variant="outlined"
        :append-inner-icon="visible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
        @click:append-inner="toggleVisibility"
      >
      </v-text-field>
      <v-btn
        class="mb-8"
        color="blue"
        size="large"
        variant="tonal"
        block
        @click="handleLogin"
        :style="'display:inline-block; padding:10px 20px; font-size:16px; border:none; transform:skew(-20deg)'"
      >
        login
      </v-btn>
      <v-card-text class="text-center">
        <a class="text-blue text-decoration-none" href="javascript:void(0)" @click="goToSignUp">
          Sign up now
          <v-icon icon="mdi-chevron-right"></v-icon>
        </a>
      </v-card-text>
      <div v-if="errorMessage" class="text-red-500 text-center">{{ errorMessage }}</div>
    </v-card>
  </div>
</template>

<script>
import logo from '../../assets/areaconnectlogo.png';
import axios from 'axios';

export default {
  name: 'LoginForm',
  data() {
    return {
      logo,
      email: '',
      password: '',
      visible: false,
      errorMessage: '',
      bearerToken: import.meta.env.VITE_BEARER_TOKEN,
      serverUrl: import.meta.env.VITE_SERVER_URL,
    };
  },
  methods: {
    toggleVisibility() {
      this.visible = !this.visible;
    },
    async handleLogin() {
      this.errorMessage = '';

      if (!this.email || !this.password) {
        this.errorMessage = 'Please enter both email and password.';
        return;
      }
      const url = this.serverUrl + `/login?email=${encodeURIComponent(this.email)}&password=${encodeURIComponent(this.password)}`;

      try {
        const response = await axios.post(url, null, {
          headers: {
              'Authorization': `Bearer ${this.bearerToken}`,
          },
        })
        console.log(response.data);
        sessionStorage.setItem('authToken', response.data.token);
        this.$router.push('/dashboard');
      } catch (error) {
        console.error(error);
        this.errorMessage = 'Login failed. Please check your credentials and try again.';
      }
    },
    goToSignUp() {
      this.$router.push('/sign-in');
    },
  },
}
</script>
