import { inject } from '@angular/core';
import { LocalStorageEnum } from '../enums/localstorage';
import { AuthService } from '../../services/auth.service';

export function isTokenExpired(): boolean {
  const lastSessionTime = localStorage.getItem(
    LocalStorageEnum.LAST_SESSION_TIME,
  );

  if (lastSessionTime === null) return false;
  const currentTime = new Date();
  const timeDifference = currentTime.getTime() - parseInt(lastSessionTime);
  const twentyMinutesInMilliseconds = 1000 * 60 * 20;
  return timeDifference >= twentyMinutesInMilliseconds;
}

export function canUpdateToken(): boolean {
  const authService = inject(AuthService);
  return !authService.isRefreshingToken() && isTokenExpired();
}
