import { Resend } from 'resend';

// Insere aqui a sua chave de API do Resend (podes criar uma gratuita em resend.com)
const resend = new Resend('COLA_AQUI_A_TUA_CHAVE_DO_RESEND');

export async function enviarEmailBoasVindas(emailUtilizador, nomeUtilizador) {
    try {
        const data = await resend.emails.send({
            from: 'Cosmonautics <onboarding@resend.dev>',
            to: [emailUtilizador],
            subject: '✧ Bem-vindo(a) ao Cosmos — A sua jornada em Cosmonautics começa agora!',
            html: `
                <div style="background-color: #030107; color: #f3e8ff; font-family: Georgia, serif; padding: 40px; text-align: center; border-radius: 20px; border: 2px solid rgba(192, 132, 252, 0.4);">
                    <h1 style="color: #ffffff; font-size: 28px; text-shadow: 0 0 20px rgba(192, 132, 252, 0.8);">Seja Bem-Vindo(a), ${nomeUtilizador}!</h1>
                    <p style="font-size: 16px; color: #e9d5ff; line-height: 1.6;">
                        A esta seção chamada <strong>Cosmonautics</strong>, onde será lançada uma série de episódios novos todas as quintas-feiras ao meio-dia.
                    </p>
                    <div style="color: #c084fc; font-size: 20px; margin: 20px 0;">☽ ✦ ☾</div>
                    <p style="font-size: 15px; color: #d8b4fe;">
                        Podcast realizado por sua astróloga de confiança, <strong>Tsuki Nashira Kin'nichiten</strong>.
                    </p>
                </div>
            `
        });
        console.log('E-mail de boas-vindas enviado com sucesso:', data);
    } catch (error) {
        console.error('Erro ao enviar e-mail:', error);
    }
}