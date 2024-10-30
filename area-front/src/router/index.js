import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../components/login/loginpage.vue';
import DashboardPage from '../components/dashboard/dashboardpage.vue';
import ActionReactionPage from '../components/action-reaction/actionreactionpage.vue';
import Services from '../components/services/services.vue';
import SigninPage from '../components/signin/signinpage.vue';
import PoliciesPage from '../components/profile/Policiespage.vue';
import AccountManagePage from '../components/profile/AccountManage.vue';
import AboutPage from '../components/profile/Aboutpage.vue';
import ContactPage from '../components/profile/Contactpage.vue';
import FileParserPage from '../components/Parser/ParseCredentials.vue';
import DiscordParserPage from '../components/Parser/ParseDiscord.vue';
import ParseSpotify from '../components/Parser/ParseSpotify.vue';
import ParserCalendar from '../components/Parser/ParserCalendar.vue';
import axios from 'axios';

const routes = [
  { path: '/', component: LoginPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/action-reaction', component: ActionReactionPage},
  { path: '/services', component: Services},
  { path: '/sign-in', component: SigninPage},
  { path: '/about', component: AboutPage},
  { path: '/account-management', component: AccountManagePage},
  { path: '/contact', component: ContactPage},
  { path: '/privacy-policies', component: PoliciesPage},
  { path: '/parser', component: FileParserPage},
  { path: '/discord-parser', component: DiscordParserPage},
  { path: '/spotify-parser', component: ParseSpotify},
  { path: '/calendar-parser', component: ParserCalendar}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

/**
 * Vérifie si l'utilisateur est authentifié.
 * @function isAuthenticated
 * @returns {boolean} - Vrai si l'utilisateur est authentifié, faux sinon.
 * @example
 * // Vérifier si l'utilisateur est authentifié
 * isAuthenticated();
 * @async
 * @throws {Error} - Une erreur si une erreur survient.
 * @description Vérifie si l'utilisateur est authentifié en vérifiant la présence d'un token d'authentification dans le sessionStorage.
*/
async function isAuthenticated() {
  const token = sessionStorage.getItem('authToken');
  if (!token) return false;
  const serverUrl = import.meta.env.VITE_SERVER_URL + '/user';

  try {
    const response = await axios.get(serverUrl, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.status === 200;
  } catch (error) {
    return false;
  }
}

/**
 * Middleware pour vérifier si l'utilisateur est authentifié.
 * @function beforeEach
 * @param {Object} to - Route vers laquelle l'utilisateur veut accéder.
 * @param {Object} from - Route depuis laquelle l'utilisateur vient.
 * @param {Function} next - Fonction pour passer à la route suivante.
 * @returns {void}
 * @example
 * // Middleware pour vérifier si l'utilisateur est authentifié
 * beforeEach(to, from, next);
 * @async
 * @throws {Error} - Une erreur si une erreur survient.
 * @description Middleware pour vérifier si l'utilisateur est authentifié avant d'accéder à une route protégée.
 * Si l'utilisateur n'est pas authentifié et qu'il essaie d'accéder à une route protégée, il est redirigé vers la page de login.
 * Sinon, il est autorisé à accéder à la route demandée.
 * @see isAuthenticated
 * @see router
 */
router.beforeEach(async (to, from, next) => {
  const publicPages = ['/', '/sign-in'];
  const authRequired = !publicPages.includes(to.path);
  const loggedIn = await isAuthenticated();

  if (authRequired && !loggedIn) {
    return next('/');
  }
  next();
});

export default router;
