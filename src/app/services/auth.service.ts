import { computed, Injectable, Signal, signal } from '@angular/core';
import { UserLogin } from '../models/user-login';
import { Observable, take } from 'rxjs';
import { Auth } from '../models/auth';
import { HttpClient } from '@angular/common/http';
import { IAuthService } from '../interfaces/auth.interface';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { LocalStorageEnum } from '../shared/enums/localstorage';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements IAuthService {
  private _isUserAuthenticated = signal(false);
  private _isRefreshingToken = signal(false);
  private _isLoggingIn = signal(false);

  isUserLoggingIn: Signal<boolean> = computed(() => this._isLoggingIn());
  isRefreshingToken: Signal<boolean> = computed(() =>
    this._isRefreshingToken(),
  );
  isUserAuthenticated: Signal<boolean> = computed(() =>
    this._isUserAuthenticated(),
  );

  constructor(
    private httpClient: HttpClient,
    private toastr: ToastrService,
    private router: Router,
    private translate: TranslateService,
  ) {}

  public validateToken() {
    this.isTokenValid()
      .pipe(take(1))
      .subscribe({
        next: (isValid) => {
          this.setUserIsAuthenticated(isValid);
        },
      });
  }

  isTokenValid(): Observable<boolean> {
    return this.httpClient.get<boolean>('auth/is-logged');
  }

  login(userLogin: UserLogin): void {
    this._isLoggingIn.set(true);
    this.httpClient
      .post<Auth>('auth/login', userLogin)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this._isLoggingIn.set(false);
          this.setUserIsAuthenticated(true);
          this.setLastLoginTime();
          this.router.navigate(['/']);
        },
        error: () => {
          const message = this.translate.instant('login.auth.error');
          this.toastr.error(message);
          this._isLoggingIn.set(false);
        },
      });
  }

  logout(): void {
    this.httpClient
      .post<void>(`auth/logout`, {})
      .pipe(take(1))
      .subscribe({
        complete: () => {
          this.handleLogout();
          const message = this.translate.instant('logout.success');
          this.toastr.success(message);
        },
        error: () => {
          const message = this.translate.instant('logout.error');
          this.toastr.error(message);
        },
      });
  }

  refreshToken(): void {
    this.setRefreshingToken(true);
    this.httpClient
      .post<Auth>(`auth/refresh`, {})
      .pipe(take(1))
      .subscribe({
        complete: () => {
          // new session generated successfully
          this.tokenRefreshed();
          if (!this.router.url.includes('/login')) {
            this.router.navigate([this.router.url]);
          } else {
            this.router.navigate(['/']);
          }
        },
        error: () => {
          // token expired
          this.handleLogout();
          this.setRefreshingToken(false);
        },
      });
  }

  public setRefreshingToken(value: boolean) {
    this._isRefreshingToken.set(true);
  }

  public tokenRefreshed() {
    this.setUserIsAuthenticated(true);
    this.setLastLoginTime();
    this._isRefreshingToken.set(false);
  }

  public handleLogout(route: string = '/') {
    localStorage.clear();
    this.setUserIsAuthenticated(false);
    this.router.navigateByUrl(route);
  }

  private setUserIsAuthenticated(value: boolean) {
    this._isUserAuthenticated.set(value);
  }

  private setLastLoginTime() {
    localStorage.setItem(
      LocalStorageEnum.LAST_SESSION_TIME,
      new Date().getTime().toString(),
    );
  }
}
