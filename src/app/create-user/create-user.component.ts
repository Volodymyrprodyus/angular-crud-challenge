import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../services/user.service';
import { UserFormValue } from '../models/user';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [CommonModule, RouterModule, UserFormComponent],
  templateUrl: './create-user.component.html',
})
export class CreateUserComponent {
  private userService = inject(UserService);
  private router = inject(Router);

  public errorMessage = '';

  public onCreateSubmit(userValue: UserFormValue): void {
    this.userService.createUser(userValue).subscribe({
      next: (newUser) => {
        alert(`User "${newUser.name}" created successfully (simulation)`);

        this.router.navigate(['/users']);
      },
      error: (err) => {
        this.errorMessage = err.message;
        console.error(err);
      },
    });
  }
}
