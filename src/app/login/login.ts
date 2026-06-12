import { AuthService } from './../services/auth';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginModel } from '../models/login.model';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private FormBuilder = inject(FormBuilder);
  private AuthService = inject(AuthService);
  private router = inject(Router);

  formularioLogin = this.FormBuilder.group( {
    email: ['', Validators.required],
    senha: ['', Validators.required],

  });

  mensagemErro = '';

  realizarLogin(): void {
    if(this.formularioLogin.invalid) {
      this.mensagemErro = 'Preencha todos os campos';
    }

    const dadosLogin = this.formularioLogin.value as LoginModel;

    this.AuthService.login(dadosLogin).subscribe({
      next: (resposta) => {
        const token = resposta.token;

        this.AuthService.salvarTokenLocalStorage(token);
        this.router.navigate(['/lista-usuarios']);

      },
      error: (erro) => {
        console.error(erro);
        this.mensagemErro = 'Email ou senha inválidos';
      }
    }

    )

  }


}
