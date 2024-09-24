<template>
    <div>
        <v-img class="mx-auto my-6" max-width="228" :src="logo" alt="Logo Area Connect"></v-img>
        <v-card class="mx-auto pa-12 pb-8" elevation="8" max-width="448" rounded="lg">
            <div class="text-subtitle-1 text-medium-emphasis">Name</div>
            <v-text-field
                density="compact"
                placeholder="Enter your Name"
                variant="outlined"
                prepend-inner-icon="mdi-account"
            ></v-text-field>
            
            <div class="text-subtitle-1 text-medium-emphasis">Mail</div>
            <v-text-field
                density="compact"
                placeholder="Enter your Mail"
                variant="outlined"
                prepend-inner-icon="mdi-email"
            ></v-text-field>
            
            <div class="text-subtitle-1 text-medium-emphasis">Password</div>
            <v-text-field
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
                :type="visible ? 'text' : 'password'"
                density="compact"
                placeholder="Confirm your password"
                prepend-inner-icon="mdi-lock-outline"
                variant="outlined"
                :append-inner-icon="visible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                @click:append-inner="handleVisibility"
            ></v-text-field>
            
            <v-btn
                class="mb-8"
                color="blue"
                size="large"
                variant="tonal"
                block
                @click="goToLogin"
            >Sign In</v-btn>
        </v-card>
    </div>
</template>

<script>
import logo from '../../assets/areaconnectlogo.png';
export default {
  name: 'SigninForm',
  data() {
    return {
      logo,
      visible: false,
      name: '',
      email: '',
      password: '',
    };
  },
  methods: {
    handleVisibility() {
        this.visible = !this.visible;
    },
    goToLogin() {
        this.$router.push('/');
    },
  },
}
</script>
