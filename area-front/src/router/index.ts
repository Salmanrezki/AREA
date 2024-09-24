import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../components/login/loginpage.vue';
import DashboardPage from '../components/dashboard/dashboardpage.vue';
import ActionReactionPage from '../components/action-reaction/actionreactionpage.vue';
import ProfilePage from '../components/profile/profilepage.vue';

const routes = [
    { path: '/', component: LoginPage },
    { path: '/dashboard', component: DashboardPage },
    { path: '/profile', component: ProfilePage},
    { path: '/action-reaction', component: ActionReactionPage},
  ];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
