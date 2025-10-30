import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import es from '../assets/locales/es.json';
import en from '../assets/locales/en.json';
import fr from '../assets/locales/fr.json';
import pt from '../assets/locales/pt.json';
import de from '../assets/locales/de.json';
import ru from '../assets/locales/ru.json';
import ar from '../assets/locales/ar.json';
import zhCN from '../assets/locales/zh-CN.json';

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      compatibilityJSON: 'v3',
      resources: {
        es: { translation: es },
        en: { translation: en },
        fr: { translation: fr },
        pt: { translation: pt },
        de: { translation: de },
        ru: { translation: ru },
        ar: { translation: ar },
        'zh-CN': { translation: zhCN }
      },
      lng: 'es',
      fallbackLng: 'en',
      interpolation: { escapeValue: false }
    });
}

export default i18n;