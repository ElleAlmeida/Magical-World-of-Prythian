export class UsuarioDAO {
    constructor() {
        // ATENÇÃO: não corrija o "Pruthian" desta chave, senão as contas já criadas somem.
        this.storageKey = '@Pruthian:usuarios';
    }

    // Busca todos os usuários cadastrados
    async listarTodos() {
        const dados = localStorage.getItem(this.storageKey);
        return dados ? JSON.parse(dados) : [];
    }

    // Busca usuário específico pelo e-mail
    async buscarPorEmail(email) {
        const usuarios = await this.listarTodos();
        return usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    // Salva um novo usuário
    async inserir(usuairoModel) {
        const usuarios = await this.listarTodos();
        const novoUsuario = {
            ...usuairoModel,
            id: Date.now(), // Simula um ID auto_increment
        };

        usuarios.push(novoUsuario);
        localStorage.setItem(this.storageKey, JSON.stringify(usuarios));
        return novoUsuario;
    }

    // NOVO: atualiza campos de um usuário (usado para redefinir a senha)
    async atualizar(id, campos) {
        const usuarios = await this.listarTodos();
        const indice = usuarios.findIndex((u) => u.id === id);
        if (indice === -1) return null;

        usuarios[indice] = { ...usuarios[indice], ...campos };
        localStorage.setItem(this.storageKey, JSON.stringify(usuarios));
        return usuarios[indice];
    }
}
