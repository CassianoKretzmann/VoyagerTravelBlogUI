import { Observable } from 'rxjs';
import { User } from '../models/user';

export interface IUserService {
  getUserProfile(): Observable<User>;
  addUser(user: User): Observable<User>;
  removeUserById(id: string): Observable<User>;
  updateUser(user: User): Observable<void>;
}
