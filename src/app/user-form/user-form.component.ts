import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User, UserFormValue } from '../models/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  @Input() public initialUser: User | null = null;
  @Output() public formSubmit = new EventEmitter<UserFormValue>();

  private fb = inject(FormBuilder);
  public form!: FormGroup;

  public ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    if (this.initialUser) {
      const [firstName, ...lastNameParts] = this.initialUser.name.split(' ');
      this.form.patchValue({
        firstName: firstName,
        lastName: lastNameParts.join(' '),
        email: this.initialUser.email,
      });
    }
  }

  public onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { firstName, lastName, email } = this.form.value;

    const userValue: UserFormValue = {
      name: `${firstName} ${lastName}`,
      email: email,
    };

    this.formSubmit.emit(userValue);
  }
}
