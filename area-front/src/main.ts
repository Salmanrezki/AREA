// main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Import du routeur
import { createVuetify } from 'vuetify';
import 'vuetify/styles';

const vuetify = createVuetify();

const app = createApp(App);

app.use(router); // Utilisation du routeur
app.use(vuetify);
app.mount('#app');
