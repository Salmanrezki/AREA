<template>
    <div>
        <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
        <v-card class="mx-auto pa-12 pb-8" elevation="8" max-width="448" rounded="lg">
            <div class="text-subtitle-1 text-medium-emphasis">Name</div>
            <v-text-field
                v-model="name"
                density="compact"
                placeholder="Enter your Name"
                variant="outlined"
                prepend-inner-icon="mdi-account"
            ></v-text-field>

            <div class="text-subtitle-1 text-medium-emphasis">Mail</div>
            <v-text-field
                v-model="email"
                density="compact"
                placeholder="Enter your Mail"
                variant="outlined"
                prepend-inner-icon="mdi-email"
            ></v-text-field>

            <div class="text-subtitle-1 text-medium-emphasis">Password</div>
            <v-text-field
                v-model="password"
                :type="visible ? 'text' : 'password'"
                density="compact"
                placeholder="Enter your password"
                prepend-inner-icon="mdi-lock-outline"
                variant="outlined"
                :append-inner-icon="visible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                @click:append-inner="handleVisibility"
            ></v-text-field>

            <div class="text-subtitle-1 text-medium-emphasis">Confirm Password</div>
            <v-text-field
                v-model="confirmPassword"
                :type="visible ? 'text' : 'password'"
                density="compact"
                placeholder="Confirm your password"
                prepend-inner-icon="mdi-lock-outline"
                variant="outlined"
                :append-inner-icon="visible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                @click:append-inner="handleVisibility"
            ></v-text-field>

            <!-- Error message display -->
            <div v-if="errorMessage" class="text-red-500">{{ errorMessage }}</div>
            <v-btn
                class="mb-8"
                color="blue"
                size="large"
                variant="tonal"
                block
                @click="handleSubmit"
            >Sign In</v-btn>
        </v-card>
    </div>
</template>

<script>
import logo from '../../assets/areaconnectlogo.png';
import bcrypt from 'bcryptjs';
import axios from 'axios';

export default {
  name: 'SigninForm',
  data() {
    return {
      logo,
      visible: false,
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      errorMessage: '',
      bearerToken: import.meta.env.VITE_BEARER_TOKEN,
      serverUrl: import.meta.env.VITE_SERVER_URL,
    };
  },
  methods: {
    handleVisibility() {
      this.visible = !this.visible;
    },
    async handleSubmit() {
      this.errorMessage = '';

      if (this.password.length < 6) {
          this.errorMessage = 'Password must be at least 6 characters long.';
          return;
      }
      if (this.password !== this.confirmPassword) {
          this.errorMessage = 'Passwords do not match.';
          return;
      }
      const hashedPassword = await bcrypt.hash(this.password, 10);
      const url = this.serverUrl + `/register?name=${encodeURIComponent(this.name)}&email=${encodeURIComponent(this.email)}&password=${encodeURIComponent(hashedPassword)}`;
      axios.post(url, null, {
          headers: {
              'Authorization': `Bearer ${this.bearerToken}`,
          },
      })
      .then((response) => {
          console.log(response.data);
          this.$router.push('/');
      })
      .catch((error) => {
          console.error(error);
          this.errorMessage = 'An error occurred while registering. Please try again.';
      });
    },
  },
}
</script>
