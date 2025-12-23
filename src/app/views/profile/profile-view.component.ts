import { Component, effect, Injector, OnInit } from '@angular/core';
import { User } from '../../models/user';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserService } from '../../services/user.service';
import { CommonModule, DatePipe } from '@angular/common';
import { take } from 'rxjs';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { ToastrService } from 'ngx-toastr';
import { InputComponent } from '../../shared/components/input/input.component';
import { AuthService } from '../../services/auth.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ErrorInfoComponent } from '../../shared/components/error-info/error-info.component';

@Component({
  selector: 'app-profile-view',
  imports: [
    CommonModule,
    FormsModule,
    ButtonComponent,
    InputComponent,
    FormsModule,
    ReactiveFormsModule,
    TranslatePipe,
    LoadingComponent,
    ErrorInfoComponent,
  ],
  providers: [DatePipe],
  templateUrl: './profile-view.component.html',
  styleUrl: './profile-view.component.scss',
})
export class ProfileViewComponent implements OnInit {
  isLoading = true;
  hasError = false;
  profile!: User;
  registeredDate: string = '';
  isUpdatingProfile: boolean = false;
  profileForm: FormGroup;

  constructor(
    private userService: UserService,
    private datePipe: DatePipe,
    private toastr: ToastrService,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private injector: Injector,
    private translate: TranslateService,
  ) {
    this.profileForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required]],
      username: [{ value: '', disabled: true }, [Validators.required]],
      registeredDate: [{ value: '', disabled: true }, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.getProfile();
  }

  getProfile(): void {
    effect(
      () => {
        if (this.authService.isUserAuthenticated()) {
          this.userService
            .getUserProfile()
            .pipe(take(1))
            .subscribe({
              next: (profile) => {
                this.profile = profile;
                this.profileForm.patchValue({
                  name: profile.name,
                  email: profile.email,
                  username: profile.username,
                  registeredDate: profile.createdAt,
                });
                this.profileForm.controls['registeredDate'].setValue(
                  this.datePipe.transform(
                    this.profile.createdAt,
                    'dd/MM/yyyy',
                  ) || '',
                );
                this.isLoading = false;
              },
              error: () => {
                this.hasError = true;
                this.isLoading = false;
              },
            });
        }
      },
      { injector: this.injector },
    );
  }

  updateProfile(): void {
    this.isUpdatingProfile = true;
    const profile = {
      id: this.profile.id,
      name: this.profileForm.get('name')?.value,
      email: this.profileForm.get('email')?.value,
    };

    this.userService
      .updateUser(profile)
      .pipe(take(1))
      .subscribe({
        error: () => {
          this.isUpdatingProfile = false;
          const message = this.translate.instant('profile.updateError');
          this.toastr.error(message);
        },
        complete: () => {
          const message = this.translate.instant('profile.updateSuccess');
          this.isUpdatingProfile = false;
          this.toastr.success(message);
        },
      });
  }
}
