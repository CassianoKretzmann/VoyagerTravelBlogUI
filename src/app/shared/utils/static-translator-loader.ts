import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import * as TranslationsEN from '../../../../public/i18n/en.json';
import * as TranslationsPT from '../../../../public/i18n/pt.json';

interface Translation {
  [key: string]: string | Translation;
}

const TRANSLATIONS: TranslationObject = {
  en: TranslationsEN,
  pt: TranslationsPT,
};

export class StaticTranslationLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<TranslationObject> {
    const translation = TRANSLATIONS[lang];
    if (translation) {
      return of(translation);
    } else {
      console.error(`Unknown language: ${lang}`);
      return of({});
    }
  }
}
