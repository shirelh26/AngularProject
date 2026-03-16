import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { User } from '../models/user';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser: User | null = null;

  constructor(private api: ApiService) { } 

  getUsers(): Observable<User[]> {
    return this.api.get<User[]>('users');
  }

  login(name: string, password: string): Observable<User[]> {
    return this.api.get<User[]>('users').pipe(
      tap(users => {
        const user = users.find(u => u.name === name && u.password === password);
        if (user) {
          this.currentUser = user;
          localStorage.setItem('user', JSON.stringify(user));
        }
      })
    );
  }

  register(newUser: any): Observable<User> {
    return this.api.post<User>('users', newUser);
  }

  getCurrentUser(): User | null {
    if (!this.currentUser) {
      const saved = localStorage.getItem('user');
      if (saved) this.currentUser = JSON.parse(saved);
    }
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('user');
  }
}





