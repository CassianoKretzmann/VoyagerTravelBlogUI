import { computed, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Locales = {
  code: 'pt' | 'en';
  name: 'PT' | 'EN';
};
@Injectable({
  providedIn: 'root',
})
export class TranslateServiceUtil {
  locales: Locales[] = [
    { code: 'pt', name: 'PT' },
    { code: 'en', name: 'EN' },
  ] as const;

  activeLocale = signal('en');

  constructor(private translate: TranslateService) {
    this.activeLocale.set(this.getDefaultLanguage() || 'en');
  }

  getDefaultLanguage(): string | undefined {
    const cookies = document.cookie.split(';');
    const lang = cookies.find((cookie) => cookie.includes('lang'));
    return lang ? lang.split('=')[1] : this.translate.getBrowserLang();
  }

  setDefaultLanguage(): void {
    const defaultLang = this.getDefaultLanguage();
    this.translate.addLangs(['en', 'pt']);
    this.translate.setDefaultLang('en');
    this.translate.use(defaultLang || 'en');
  }

  useLanguage(): void {
    document.cookie = `lang=${this.activeLocale()}`;
    this.translate.use(this.activeLocale());
  }
}
