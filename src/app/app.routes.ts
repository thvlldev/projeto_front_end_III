import { Routes } from '@angular/router';
import { CadastroComponent } from './pages/cadastro/cadastro';
import { Login } from './login/login';
import { ListaUsuarios } from './lista-usuarios/lista-usuarios';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
 {
 path: '',
 redirectTo: 'cadastro',
 pathMatch: 'full',
 },

 {
 path: 'cadastro',
 component: CadastroComponent
 },

 {path: 'lista-usuarios', component: ListaUsuarios, canActivate: [authGuard]},

 {path: 'login', component: Login},

 {path: '**', redirectTo: 'login'}
];
