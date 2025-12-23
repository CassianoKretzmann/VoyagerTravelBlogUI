import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { baseUrlInterceptor } from './shared/utils/interceptors/base-url.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { camelCaseConverterInterceptor } from './shared/utils/interceptors/camel-case-converter.interceptor';
import { authInterceptor } from './shared/utils/interceptors/auth.interceptor';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { StaticTranslationLoader } from './shared/utils/static-translator-loader';
import { refreshTokenInterceptor } from './shared/utils/interceptors/refresh-token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(
      withInterceptors([
        baseUrlInterceptor,
        camelCaseConverterInterceptor,
        refreshTokenInterceptor,
        authInterceptor,
      ]),
    ),
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useClass: StaticTranslationLoader,
      },
    }),
    provideAnimations(),
    provideToastr(),
  ],
};
