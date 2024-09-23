<template>
  <div>
    <HeaderPage />
    <v-container>
      <h1>Welcome to the Dashboard!</h1>
    </v-container>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';

export default {
  name: 'DashboardPage',
  components: {
    HeaderPage,
  },
}
</script>

<style scoped>
</style>
