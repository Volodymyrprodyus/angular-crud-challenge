import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { User, UserFormValue } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  public getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  public getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  public createUser(user: UserFormValue): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(catchError(this.handleError));
  }

  public updateUser(id: number, user: UserFormValue): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user).pipe(catchError(this.handleError));
  }

  public deleteUser(id: number): Observable<object> {
    return this.http.delete<object>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(error: unknown) {
    console.error('API Error:', error);
    return throwError(() => new Error('Щось пішло не так; спробуйте пізніше.'));
  }
}
