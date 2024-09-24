import { createI18n } from 'vue-i18n';
import french from './french.json';
import english from './english.json';

const messages = {
  fr: {
    message: french
  },
  en: {
    message: english
  }
};


const i18n = createI18n({
  locale: 'fr', // Langue par défaut
  messages,
});

export default i18n;