export class UsuarioModel {
    constructor({ id = null, nome, email, senha, corte = null, perguntaSecreta = null, respostaSecreta = null }) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.corte = corte;
        // Usadas na recuperação de e-mail e senha
        this.perguntaSecreta = perguntaSecreta;
        this.respostaSecreta = respostaSecreta;
    }
}
