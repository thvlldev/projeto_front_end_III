import { LoginModel, LoginResponseModel } from './../models/login.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CadastroUsuarioRequest } from '../models/cadastro-usuario.model';
@Injectable({
 providedIn: 'root'
})
export class AuthService {
 private readonly http = inject(HttpClient);
 private readonly baseUrl = environment.apiUrl;
 cadastrar(usuario: CadastroUsuarioRequest): Observable<unknown> {
 return this.http.post<unknown>(this.baseUrl + 'auth/register', usuario);



 }

 login(dadosLogin: LoginModel): Observable<LoginResponseModel> {
  return this.http.post<LoginResponseModel>(`${this.baseUrl}auth/login`, dadosLogin);
 }

 salvarTokenLocalStorage(token: string): void {
  localStorage.setItem('acess_token', token);
 }

 salvarTokenSessionStorage(token: string): void {
  sessionStorage.setItem('acess_token', token);
 }

 salvarTokenCookie(token: string): void {
  document.cookie = `acess_token = ${token}; path=/`;
 }


 buscarToken(): string | null {
  const tokenLocalStorage = localStorage.getItem('acess_token');
  if(tokenLocalStorage) {
    return tokenLocalStorage
  }

  const tokenSessionStorage = sessionStorage.getItem('acess_token')
  if(tokenSessionStorage)
    return tokenSessionStorage;

    const cookies = document.cookie.split(';')
    for(const cookie of cookies) {
      const [nome, valor] = cookie.trim().split('=')

      if(nome === 'acess_token') {
        return valor;

      }


    }

    return null;
 }

 usuarioEstaLogado(): boolean{
  return this.buscarToken() !== null;
 }

 logout(): void{
  localStorage.removeItem('acess_token');
  sessionStorage.removeItem('acess_token');
  document.cookie = 'acess_token=; Max_age = 0; path=/';
 }

}
