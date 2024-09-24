<template>
  <div>
    <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
    <v-card class="mx-auto pa-12 pb-8" elevation="8" max-width="448" rounded="lg">
      <div class="text-subtitle-1 text-medium-emphasis">Account</div>
      <v-text-field
        density="compact"
        placeholder="Email address"
        prepend-inner-icon="mdi-email-outline"
        variant="outlined"
      >
      </v-text-field>
      <div class="text-subtitle-1 text-medium-emphasis d-flex align-center justify-space-between">Password</div>
      <v-text-field
        :type="visible ? 'text' : 'password'"
        density="compact"
        placeholder="Enter your password"
        prepend-inner-icon="mdi-lock-outline"
        variant="outlined"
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
    </v-card>
  </div>
</template>

<script>
import logo from '../../assets/areaconnectlogo.png';

export default {
  name: 'LoginForm',
  data() {
    return {
      logo,
      email: '',
      password: '',
    };
  },
  methods: {
    handleLogin() {
      this.$emit('login', { email: this.email, password: this.password });
    },
    goToSignUp() {
      this.$router.push('/sign-in'); // Redirection vers la page /sign-in
    },
  },
}
</script>
