import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { LoginPage } from './login.page';

export const routes: Routes = [
  { path: '', component: LoginPage },
  { path: 'home', component: HomePage },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];