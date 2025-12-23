import { Injectable } from '@angular/core';
import { IUserService } from '../interfaces/user.interface';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService implements IUserService {
  constructor(private httpClient: HttpClient) {}
  addUser(user: User): Observable<User> {
    return this.httpClient.post<User>('users', user);
  }

  getUserProfile(): Observable<User> {
    return this.httpClient.get<User>(`users/profile`);
  }

  removeUserById(id: string): Observable<User> {
    return this.httpClient.delete<User>(`users/${id}`);
  }

  updateUser(user: Pick<User, 'id' | 'name' | 'email'>): Observable<void> {
    return this.httpClient.put<void>('users', user);
  }
}
