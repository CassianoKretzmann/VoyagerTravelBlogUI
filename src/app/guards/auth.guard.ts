import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { isTokenExpired } from '../shared/utils/is-token-expired';
import { HttpClient } from '@angular/common/http';
import { Auth } from '../models/auth';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const httpClient = inject(HttpClient);
  const router = inject(Router);

  if (authService.isUserAuthenticated() && !isTokenExpired()) {
    return true;
  }

  authService.setRefreshingToken(true);
  return httpClient.post<Auth>('auth/refresh', {}).pipe(
    map((e) => {
      authService.tokenRefreshed();
      return true;
    }),
    catchError((err) => {
      authService.setRefreshingToken(false);
      router.navigate(['/login']);
      return of(false);
    }),
  );
};
