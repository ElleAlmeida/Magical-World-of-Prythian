import { UsuarioDAO } from '../dao/UsuarioDAO';
import { UsuarioModel } from '../models/UsuarioModel';

// Perguntas que a pessoa pode escolher no cadastro
export const PERGUNTAS_SECRETAS = [
    'Qual o nome do seu primeiro animal de estimação?',
    'Em que cidade você nasceu?',
    'Qual o nome da sua melhor amiga ou do seu melhor amigo de infância?',
    'Qual o seu livro favorito?',
    'Qual era o nome da sua escola primária?',
];

// Ignora maiúsculas, acentos e espaços extras: "  São Paulo " == "sao paulo"
const normalizar = (texto) =>
    (texto || '')
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/\s+/g, ' ');

const MSG_SEM_RECUPERACAO =
    'Esta conta foi criada antes da recuperação existir e não tem pergunta secreta. Crie uma nova conta ou peça ajuda ao administrador.';

export class AuthController {
    constructor() {
        this.usuarioDAO = new UsuarioDAO();
    }

    async registrar({ nome, email, senha, perguntaSecreta, respostaSecreta }) {
        if (!nome || !email || !senha) {
            throw new Error('Preencha todos os campos para atravessar a Muralha.');
        }

        if (senha.length < 6) {
            throw new Error('Sua palavra-passe mágica precisa ter pelo menos 6 caracteres.');
        }

        if (!perguntaSecreta || normalizar(respostaSecreta).length < 2) {
            throw new Error('Escolha uma pergunta secreta e responda: ela serve para recuperar o seu acesso.');
        }

        const usuarioExistente = await this.usuarioDAO.buscarPorEmail(email);
        if (usuarioExistente) {
            throw new Error('Este e-mail já está cadastrado nos arquivos de Velaris.');
        }

        const novoUsuario = new UsuarioModel({
            nome,
            email,
            senha,
            perguntaSecreta,
            respostaSecreta: normalizar(respostaSecreta),
        });
        return await this.usuarioDAO.inserir(novoUsuario);
    }

    async autenticar({ email, senha }) {
        if (!email || !senha) {
            throw new Error('Preencha o e-mail e a palavra-passe.');
        }

        const usuario = await this.usuarioDAO.buscarPorEmail(email);
        if (!usuario || usuario.senha !== senha) {
            throw new Error('Credenciais inválidas. Os guardas da Corte negaram o acesso.');
        }

        return usuario;
    }

    // ---------- RECUPERAÇÃO ----------

    // Esqueci a senha, passo 1: descobre a pergunta secreta pelo e-mail
    async buscarPerguntaPorEmail(email) {
        if (!email) throw new Error('Informe o e-mail da sua conta.');

        const usuario = await this.usuarioDAO.buscarPorEmail(email);
        if (!usuario) throw new Error('Nenhuma conta foi encontrada com este e-mail.');
        if (!usuario.perguntaSecreta) throw new Error(MSG_SEM_RECUPERACAO);

        return usuario.perguntaSecreta;
    }

    // Esqueci a senha, passo 2: confere a resposta e grava a senha nova
    async redefinirSenha({ email, resposta, novaSenha }) {
        const usuario = await this.usuarioDAO.buscarPorEmail(email || '');
        if (!usuario || !usuario.perguntaSecreta) {
            throw new Error('Não foi possível redefinir a senha desta conta.');
        }

        if (normalizar(resposta) !== usuario.respostaSecreta) {
            throw new Error('A resposta secreta não confere. Tente novamente.');
        }

        if (!novaSenha || novaSenha.length < 6) {
            throw new Error('A nova palavra-passe precisa ter pelo menos 6 caracteres.');
        }

        await this.usuarioDAO.atualizar(usuario.id, { senha: novaSenha });
        return true;
    }

    // Esqueci o e-mail, passo 1: descobre a pergunta pelo nome
    async buscarPerguntaPorNome(nome) {
        if (!normalizar(nome)) throw new Error('Informe o nome que usou no cadastro.');

        const todos = await this.usuarioDAO.listarTodos();
        const encontrados = todos.filter((u) => normalizar(u.nome) === normalizar(nome));

        if (encontrados.length === 0) throw new Error('Nenhuma conta foi encontrada com este nome.');

        const comPergunta = encontrados.find((u) => u.perguntaSecreta);
        if (!comPergunta) throw new Error(MSG_SEM_RECUPERACAO);

        return comPergunta.perguntaSecreta;
    }

    // Esqueci o e-mail, passo 2: confere a resposta e devolve o e-mail da conta
    async recuperarEmail({ nome, resposta }) {
        const todos = await this.usuarioDAO.listarTodos();
        const dono = todos.find(
            (u) =>
                normalizar(u.nome) === normalizar(nome) &&
                u.perguntaSecreta &&
                u.respostaSecreta === normalizar(resposta)
        );

        if (!dono) throw new Error('A resposta secreta não confere. Tente novamente.');
        return dono.email;
    }
}
