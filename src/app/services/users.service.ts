import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { UserTO } from '../types/user.type';

@Injectable({
  providedIn: 'root'
})

export class UsersService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  getUsers(): Observable<UserTO[]> {
    return this.http.get<UserTO[]>(this.apiUrl).pipe(
      catchError(error => {
        return throwError(() => new Error('Failed to fetch users. Please try again later.'));
      })
    );
  }

  getUserById(id: string | null): Observable<UserTO> {
    const idNum = Number(id);
    return this.http.get<UserTO>(`${this.apiUrl}/${idNum}`).pipe(
      catchError(error => {
        return throwError(() => new Error('Failed to fetch user details. Please try again later.'));
      })
    );
  }
}
