import { supabase } from '../lib/supabase';

// Mantido por enquanto para o Login.jsx não quebrar; pode ser removido depois
export const PERGUNTAS_SECRETAS = [];

// Converte o usuário do Supabase para o formato que o site já usava
const paraUsuario = (u) =>
    u && {
        id: u.id,
        nome: u.user_metadata?.nome || '',
        email: u.email,
        corte: u.user_metadata?.corte || null,
    };

export class AuthController {
    async registrar({ nome, email, senha }) {
    const emailLimpo = email?.trim();
    const nomeLimpo = nome?.trim();

    if (!nomeLimpo || !emailLimpo || !senha) {
        throw new Error('Preencha todos os campos para atravessar a Muralha.');
    }
    if (senha.length < 6) {
        throw new Error('Sua palavra-passe mágica precisa ter pelo menos 6 caracteres.');
    }

    const { data, error } = await supabase.auth.signUp({
        email: emailLimpo,
        password: senha,
        options: { data: { nome: nomeLimpo, corte: null } },
    });

    if (error) {
        if (/already|registered/i.test(error.message)) {
            throw new Error('Este e-mail já está cadastrado nos arquivos de Velaris.');
        }
        throw new Error(error.message);
    }
    return paraUsuario(data.user);
}

async autenticar({ email, senha }) {
    const emailLimpo = email?.trim();

    if (!emailLimpo || !senha) {
        throw new Error('Preencha o e-mail e a palavra-passe.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: emailLimpo,
        password: senha,
    });

    if (error) {
        console.error('Erro login Supabase:', error.message);
        throw new Error('Credenciais inválidas. Os guardas da Corte negaram o acesso.');
    }
    return paraUsuario(data.user);
}
   

    // Usuário que já está logado (a sessão fica guardada pelo próprio Supabase)
    async obterUsuarioAtual() {
        const { data } = await supabase.auth.getUser();
        return paraUsuario(data?.user);
    }

   async sair() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Erro ao sair do Supabase:', error.message);
    throw new Error('Não foi possível encerrar a sessão.');
  }
}

    // Salva a corte escolhida no perfil da conta (vale em qualquer dispositivo)
    async atualizarCorte(corte) {
        const { data, error } = await supabase.auth.updateUser({ data: { corte } });
        if (error) throw new Error(error.message);
        return paraUsuario(data.user);
    }

    // Esqueci a senha: o Supabase envia um link para o e-mail
    async enviarLinkRecuperacao(email) {
        if (!email) throw new Error('Informe o e-mail da sua conta.');
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/redefinir-senha`,
        });
        if (error) throw new Error(error.message);
        return true;
    }

    // Tela que abre pelo link do e-mail, para gravar a senha nova
    async redefinirSenha(novaSenha) {
        if (!novaSenha || novaSenha.length < 6) {
            throw new Error('A nova palavra-passe precisa ter pelo menos 6 caracteres.');
        }
        const { error } = await supabase.auth.updateUser({ password: novaSenha });
        if (error) throw new Error(error.message);
        return true;
    }
}