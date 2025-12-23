import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { canUpdateToken } from '../is-token-expired';

export const refreshTokenInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip refresh token requests to avoid infinite loop
  // Skip logout requests to avoid refreshing token after logout
  if (['refresh', 'logout'].includes(req.url)) {
    return next(req);
  }

  const authService = inject(AuthService);

  if (canUpdateToken()) {
    authService.refreshToken();
  }

  return next(req);
};
