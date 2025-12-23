import { CommonModule } from '@angular/common';
import { Component, effect, Injector, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../../models/user';
import { AuthService } from '../../../services/auth.service';
import { LocaleSwitcherComponent } from '../locale-switcher/locale-switcher.component';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, LocaleSwitcherComponent, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  isUserAuthenticated: boolean = false;
  isDropdownOpen = false;
  userId?: string;
  user?: User;

  constructor(
    private authService: AuthService,
    private injector: Injector,
  ) {}

  ngOnInit() {
    this.getIsUSerAuthenticated();
  }

  getIsUSerAuthenticated() {
    effect(
      () => {
        this.isUserAuthenticated = this.authService.isUserAuthenticated();
      },
      { injector: this.injector },
    );
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout() {
    this.authService.logout();
  }
}
