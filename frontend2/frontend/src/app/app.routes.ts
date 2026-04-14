import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Usuarios } from './usuarios/usuarios';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'usuarios', component: Usuarios }
];