import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import en from '../locales/en.json';
import es from '../locales/es.json';

const i18n = new I18n({
  en,
  es,
});

const deviceLocale = getLocales()[0]?.languageCode || 'en';
i18n.locale = deviceLocale;
i18n.enableFallback = true;
i18n.defaultLocale = 'en';

class LocalizationService {
  private i18n: I18n;

  constructor() {
    this.i18n = i18n;
  }

  t(key: string, options?: any): string {
    return this.i18n.t(key, options);
  }

  getLocale(): string {
    return this.i18n.locale;
  }

  setLocale(locale: 'en' | 'es'): void {
    this.i18n.locale = locale;
  }

  getAvailableLocales(): string[] {
    return ['en', 'es'];
  }

  formatCurrency(amount: number, locale?: string): string {
    const currentLocale = locale || this.i18n.locale;
    const currency = currentLocale.startsWith('es') ? 'EUR' : 'USD';
    
    return new Intl.NumberFormat(currentLocale, {
      style: 'currency',
      currency,
    }).format(amount);
  }

  formatDate(date: Date, locale?: string): string {
    const currentLocale = locale || this.i18n.locale;
    return new Intl.DateTimeFormat(currentLocale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }

  getDeviceLocale(): string {
    return getLocales()[0]?.languageCode || 'en';
  }
}

export const localizationService = new LocalizationService();

export const t = (key: string, options?: any) => localizationService.t(key, options);
export const setLocale = (locale: 'en' | 'es') => localizationService.setLocale(locale);
export const getLocale = () => localizationService.getLocale();
