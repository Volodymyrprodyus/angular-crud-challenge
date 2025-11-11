import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, switchMap, catchError, EMPTY } from 'rxjs';
import { User, UserFormValue } from '../models/user';
import { UserService } from '../services/user.service';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, UserFormComponent],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);

  public user$!: Observable<User>;
  public errorMessage = '';
  public isEditing = false;

  public currentUser: User | null = null;

  public ngOnInit(): void {
    this.user$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = Number(params.get('id'));
        if (!id) {
          this.router.navigate(['/users']);
          return EMPTY;
        }
        return this.userService.getUser(id);
      }),
      catchError((err: Error) => {
        this.errorMessage = err.message;
        return EMPTY;
      })
    );

    this.user$.subscribe((user) => (this.currentUser = user));
  }

  public onEditSubmit(userValue: UserFormValue): void {
    if (!this.currentUser) return;

    this.userService.updateUser(this.currentUser.id, userValue).subscribe({
      next: (updatedUser) => {
        alert('User updated (simulation)');
        this.isEditing = false;
        this.currentUser = { ...this.currentUser, ...updatedUser };
        this.ngOnInit();
      },
      error: (err) => (this.errorMessage = err.message),
    });
  }

  public onDelete(): void {
    if (!this.currentUser) return;

    if (confirm('Are you sure?')) {
      this.userService.deleteUser(this.currentUser.id).subscribe({
        next: () => {
          alert('User deleted (simulation)');
          this.router.navigate(['/users']);
        },
        error: (err) => (this.errorMessage = err.message),
      });
    }
  }
}
