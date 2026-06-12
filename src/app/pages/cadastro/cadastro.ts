import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CadastroUsuarioRequest } from '../../models/cadastro-usuario.model';
import { AuthService } from '../../services/auth';
import { RouterLink } from '@angular/router';
@Component({
 selector: 'app-cadastro',
 imports: [ReactiveFormsModule, RouterLink],
 templateUrl: './cadastro.html',
 styleUrl: './cadastro.css'
})
export class CadastroComponent {
 private readonly authService = inject(AuthService);
 carregando = false;
 mensagemSucesso = '';
 mensagemErro = '';
 cadastroForm = new FormGroup({
 nome: new FormControl('', { nonNullable: true }),
 email: new FormControl('', { nonNullable: true }),
 senha: new FormControl('', { nonNullable: true }),
 repetirSenha: new FormControl('', { nonNullable: true })


 });
 onSubmit(): void {
 this.mensagemSucesso = '';
 this.mensagemErro = '';
 this.carregando = true;
 const formValue = this.cadastroForm.getRawValue();
 const usuario: CadastroUsuarioRequest = {
 nome: formValue.nome,
 email: formValue.email,
 senha: formValue.senha
 };
 this.authService.cadastrar(usuario).subscribe({
 next: () => {
 this.mensagemSucesso = 'Cadastro realizado com sucesso!';
 this.limparFormulario();
 },
 error: (erro) => {
 console.error('Erro ao cadastrar usuário:', erro);
 this.mensagemErro = 'Não foi possível realizar o cadastro. Verifique os dados e tente novamente';
 },
 complete: () => {
 this.carregando = false;
 }
 });
 }
 limparFormulario(): void {
 this.cadastroForm.reset({
 nome: '',
 email: '',
 senha: '',
 repetirSenha: ''
 });
 }
}
