import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable, EMPTY, catchError } from 'rxjs';
import { User } from '../models/user';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);

  public users$!: Observable<User[]>;
  public errorMessage = '';

  public ngOnInit(): void {
    this.loadUsers();
  }

  public loadUsers(): void {
    this.users$ = this.userService.getUsers().pipe(
      catchError((err: Error) => {
        this.errorMessage = err.message;
        return EMPTY;
      })
    );
  }

  public onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          alert('User deleted (simulation)');
          this.loadUsers();
        },
        error: (err) => (this.errorMessage = err.message),
      });
    }
  }
}
