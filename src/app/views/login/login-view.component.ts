import { Component, effect, Injector, OnInit, Signal } from '@angular/core';
import { InputComponent } from '../../shared/components/input/input.component';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { AuthService } from '../../services/auth.service';
import { TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { TranslateServiceUtil } from '../../shared/utils/translate-service';

@Component({
  selector: 'app-login-view',
  imports: [
    InputComponent,
    FormsModule,
    ButtonComponent,
    ReactiveFormsModule,
    TranslatePipe,
    TranslateModule,
  ],
  templateUrl: './login-view.component.html',
  styleUrl: './login-view.component.scss',
})
export class LoginViewComponent implements OnInit {
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private injector: Injector,
    private translateServiceUtil: TranslateServiceUtil,
  ) {
    this.translateServiceUtil.setDefaultLanguage();
    this.isLoggingIn = this.authService.isUserLoggingIn;
  }

  isLoggingIn: Signal<boolean>;
  loginForm!: FormGroup;

  ngOnInit(): void {
    this.handleUserAlreadyLoggedIn();
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  handleUserAlreadyLoggedIn(): void {
    effect(
      () => {
        if (this.authService.isUserAuthenticated()) {
          this.router.navigate(['/']);
        }
      },
      { injector: this.injector },
    );
  }

  hasError(property: string): boolean {
    const field = this.loginForm.get(property);
    return field?.errors?.['required'];
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value);
    }
  }
}
