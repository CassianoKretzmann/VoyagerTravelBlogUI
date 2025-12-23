import { Observable } from 'rxjs';
import { UserLogin } from '../models/user-login';

export interface IAuthService {
  isTokenValid(): Observable<boolean>;
  login(userLogin: UserLogin): void;
  logout(): void;
  refreshToken(): void;
}
