import React, { useState } from 'react';
import { motion } from 'framer-motion';

const fonteSans = "'Segoe UI', system-ui, -apple-system, sans-serif";

const estiloCampo = {
  width: '100%',
  backgroundColor: 'rgba(5, 2, 14, 0.82)',
  border: '1px solid rgba(196, 181, 253, 0.5)',
  borderRadius: '12px',
  padding: '13px 18px',
  color: '#faf5ff',
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.3,
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  outline: 'none',
  boxSizing: 'border-box',
};

const estiloRotulo = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '1.8px',
  color: 'rgba(233, 213, 255, 0.95)',
  marginBottom: '8px',
  fontFamily: "'Cinzel', serif",
};

const estiloAlerta = {
  marginBottom: '18px',
  padding: '14px 16px',
  borderRadius: '12px',
  fontSize: '17px',
  fontWeight: 600,
  lineHeight: 1.5,
  textAlign: 'center',
  color: '#ffffff',
  fontFamily: fonteSans,
  textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)',
  backgroundColor: 'rgba(127, 29, 29, 0.95)',
  border: '1.5px solid rgba(252, 165, 165, 0.85)',
};

const estiloBotao = {
  width: '100%',
  marginTop: '8px',
  background: 'linear-gradient(135deg, #6b21a8 0%, #3730a3 50%, #581c87 100%)',
  color: '#ffffff',
  fontFamily: "'Cinzel', serif",
  letterSpacing: '1.5px',
  padding: '14px',
  borderRadius: '12px',
  border: '1px solid rgba(233, 213, 255, 0.55)',
  cursor: 'pointer',
  boxShadow: '0 0 25px rgba(139, 92, 246, 0.5)',
  fontSize: '14px',
  fontWeight: 600,
};

const estiloLink = {
  background: 'none',
  border: 'none',
  color: '#e9d5ff',
  cursor: 'pointer',
  fontSize: '15px',
  textDecoration: 'underline',
  fontFamily: fonteSans,
  marginTop: '16px',
};

const TITULOS = {
  menu: ['Recuperar acesso', 'O que você esqueceu?'],
  'senha-1': ['Esqueci a senha', 'Informe o e-mail da sua conta.'],
  'senha-2': ['Esqueci a senha', 'Responda a pergunta secreta e crie uma senha nova.'],
  'email-1': ['Esqueci o e-mail', 'Informe o nome que usou no cadastro.'],
  'email-2': ['Esqueci o e-mail', 'Responda a pergunta secreta para revelar o e-mail.'],
  'email-ok': ['E-mail encontrado', 'Este é o e-mail da sua conta:'],
};

export function RecuperarAcesso({ authController, emailInicial = '', onClose, onSenhaRedefinida, onEmailEncontrado }) {
  const [etapa, setEtapa] = useState('menu');
  const [email, setEmail] = useState(emailInicial);
  const [nome, setNome] = useState('');
  const [pergunta, setPergunta] = useState('');
  const [resposta, setResposta] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [emailEncontrado, setEmailEncontrado] = useState('');
  const [erro, setErro] = useState('');

  const ir = (proxima) => {
    setErro('');
    setEtapa(proxima);
  };

  // Executa uma ação e mostra o erro na tela se ela falhar
  const executar = (acao) => async (e) => {
    e.preventDefault();
    setErro('');
    try {
      await acao();
    } catch (err) {
      setErro(err.message);
    }
  };

  const buscarPerguntaSenha = executar(async () => {
    setPergunta(await authController.buscarPerguntaPorEmail(email));
    setEtapa('senha-2');
  });

  const redefinir = executar(async () => {
    if (novaSenha !== confirmar) throw new Error('As duas senhas precisam ser iguais.');
    await authController.redefinirSenha({ email, resposta, novaSenha });
    onSenhaRedefinida?.(email);
  });

  const buscarPerguntaNome = executar(async () => {
    setPergunta(await authController.buscarPerguntaPorNome(nome));
    setEtapa('email-2');
  });

  const descobrirEmail = executar(async () => {
    setEmailEncontrado(await authController.recuperarEmail({ nome, resposta }));
    setEtapa('email-ok');
  });

  const campo = (rotulo, valor, setValor, extra = {}) => (
    <div>
      <label style={estiloRotulo}>{rotulo}</label>
      <input className="campo-prythian" value={valor} onChange={(e) => setValor(e.target.value)} style={estiloCampo} {...extra} />
    </div>
  );

  const blocoPergunta = (
    <div
      style={{
        padding: '14px 16px',
        borderRadius: '12px',
        backgroundColor: 'rgba(76, 29, 149, 0.55)',
        border: '1px solid rgba(216, 180, 254, 0.6)',
        color: '#ffffff',
        fontFamily: fonteSans,
        fontSize: '17px',
        fontWeight: 600,
        lineHeight: 1.5,
        textAlign: 'center',
      }}
    >
      ✦ {pergunta}
    </div>
  );

  const formStyle = { display: 'flex', flexDirection: 'column', gap: '16px' };
  const [titulo, texto] = TITULOS[etapa];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(3, 1, 10, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          boxSizing: 'border-box',
          background: 'linear-gradient(135deg, rgba(24, 10, 50, 0.97) 0%, rgba(8, 3, 20, 0.99) 100%)',
          border: '1.5px solid rgba(192, 132, 252, 0.6)',
          borderRadius: '24px',
          padding: '36px 32px 28px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(168, 85, 247, 0.4)',
          color: '#f3e8ff',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#d8b4fe', fontFamily: "'Cinzel', serif" }}>✦ RECUPERAR ACESSO ✦</div>
          <h2 style={{ margin: '10px 0 8px', fontSize: '26px', color: '#fff', fontFamily: "'Cinzel', serif", letterSpacing: '1px' }}>{titulo}</h2>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.5, color: 'rgba(243, 232, 255, 0.95)', fontFamily: fonteSans }}>{texto}</p>
        </div>

        {erro && (
          <div role="alert" style={estiloAlerta}>
            ⚠ {erro}
          </div>
        )}

        {etapa === 'menu' && (
          <div style={formStyle}>
            <button type="button" style={estiloBotao} onClick={() => ir('senha-1')}>Esqueci a senha</button>
            <button type="button" style={estiloBotao} onClick={() => ir('email-1')}>Esqueci o e-mail</button>
          </div>
        )}

        {etapa === 'senha-1' && (
          <form onSubmit={buscarPerguntaSenha} style={formStyle}>
            {campo('E-mail Mágico', email, setEmail, { type: 'email', placeholder: 'exemplo@velaris.night' })}
            <button type="submit" style={estiloBotao}>Continuar</button>
          </form>
        )}

        {etapa === 'senha-2' && (
          <form onSubmit={redefinir} style={formStyle}>
            {blocoPergunta}
            {campo('Resposta secreta', resposta, setResposta, { type: 'text', placeholder: 'Sua resposta' })}
            {campo('Nova senha', novaSenha, setNovaSenha, { type: 'password', placeholder: 'Mínimo de 6 caracteres' })}
            {campo('Repita a nova senha', confirmar, setConfirmar, { type: 'password', placeholder: '••••••••' })}
            <button type="submit" style={estiloBotao}>Redefinir senha</button>
          </form>
        )}

        {etapa === 'email-1' && (
          <form onSubmit={buscarPerguntaNome} style={formStyle}>
            {campo('Nome', nome, setNome, { type: 'text', placeholder: 'Feyre Archeron' })}
            <button type="submit" style={estiloBotao}>Continuar</button>
          </form>
        )}

        {etapa === 'email-2' && (
          <form onSubmit={descobrirEmail} style={formStyle}>
            {blocoPergunta}
            {campo('Resposta secreta', resposta, setResposta, { type: 'text', placeholder: 'Sua resposta' })}
            <button type="submit" style={estiloBotao}>Revelar e-mail</button>
          </form>
        )}

        {etapa === 'email-ok' && (
          <div style={formStyle}>
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                textAlign: 'center',
                backgroundColor: 'rgba(76, 29, 149, 0.6)',
                border: '1.5px solid rgba(216, 180, 254, 0.85)',
                color: '#ffffff',
                fontFamily: fonteSans,
                fontSize: '20px',
                fontWeight: 700,
                wordBreak: 'break-all',
              }}
            >
              {emailEncontrado}
            </div>
            <button type="button" style={estiloBotao} onClick={() => onEmailEncontrado?.(emailEncontrado)}>
              Usar este e-mail no login
            </button>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          {etapa !== 'menu' && etapa !== 'email-ok' && (
            <button type="button" style={{ ...estiloLink, marginRight: '18px' }} onClick={() => ir('menu')}>
              ◄ Voltar
            </button>
          )}
          <button type="button" style={estiloLink} onClick={onClose}>
            Fechar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
