import { Routes } from '@angular/router';
import { HomeViewComponent } from './views/home/home-view.component';
import { PostViewComponent } from './views/post/post-view.component';
import { ProfileViewComponent } from './views/profile/profile-view.component';
import { LoginViewComponent } from './views/login/login-view.component';
import { BaseViewComponent } from './shared/layout/base-view/base-view.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginViewComponent },
  {
    path: '',
    component: BaseViewComponent,
    children: [
      { path: '', component: HomeViewComponent },
      { path: 'post/:id', component: PostViewComponent },
      {
        path: 'profile',
        component: ProfileViewComponent,
        canActivate: [authGuard],
      },
    ],
  },
];
