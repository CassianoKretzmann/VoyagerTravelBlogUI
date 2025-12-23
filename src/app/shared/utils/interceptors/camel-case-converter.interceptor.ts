import {
  HttpEvent,
  HttpHandlerFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import camelCaseKeys from 'camelcase-keys';
import { map, Observable } from 'rxjs';

export function camelCaseConverterInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(map(convertResponseToCamelCase));
}

function convertResponseToCamelCase(response: HttpEvent<any>) {
  if (response instanceof HttpResponse) {
    if (response.body) {
      return response.clone({
        body: camelCaseKeys(response.body),
      });
    }
  }
  return response;
}
