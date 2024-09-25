import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../components/login/loginpage.vue';
import DashboardPage from '../components/dashboard/dashboardpage.vue';
import ActionReactionPage from '../components/action-reaction/actionreactionpage.vue';
import ProfilePage from '../components/profile/profilepage.vue';
import signinpage from '../components/signin/signinpage.vue';
import Policiespage from '../components/profile/Policiespage.vue';
import AccountManagePage from '../components/profile/AccountManage.vue';
import Aboutpage from '../components/profile/Aboutpage.vue';
import Contactpage from '../components/profile/Contactpage.vue';

const routes = [
    { path: '/', component: LoginPage },
    { path: '/dashboard', component: DashboardPage },
    { path: '/profile', component: ProfilePage},
    { path: '/action-reaction', component: ActionReactionPage},
    { path: '/sign-in', component: signinpage},
    { path: '/about', component: Aboutpage},
    { path: '/account-management', component: AccountManagePage},
    { path: '/contact', component: Contactpage},
    { path: '/privatie-policies', component: Policiespage},
  ];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
