import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {ApplicationConfig,importProvidersFrom,provideZoneChangeDetection,} from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { PoHttpRequestModule, PoI18nModule, PoI18nConfig } from '@po-ui/ng-components'; 

const i18nConfig: PoI18nConfig = {
  default: { language: 'pt-BR', context: 'general', cache: true },
  contexts: { general: { 'pt-BR': { } } }
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()), 
    importProvidersFrom([
      PoHttpRequestModule,
      PoI18nModule.config(i18nConfig),
    ]),
    { provide: "Window", useValue: window },
    provideZoneChangeDetection({ eventCoalescing: true })
  ],
};