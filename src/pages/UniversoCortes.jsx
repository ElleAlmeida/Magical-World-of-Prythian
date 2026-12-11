import React, { useState } from 'react';
import { motion } from 'framer-motion';
import fundoPrimaveril from '/assets/CortePrimaveril.jpg';
import fundoCorteNoturna from '/assets/CorteNoturna.jpg';
import fundoCorteEstival from '/assets/CorteEstival.jpg';
import fundoCorteCrepuscular from '/assets/CorteCrepuscular.jpg';
import fundoCorteInvernal from '/assets/CorteInvernal.jpg';
import fundoCorteDiurna from '/assets/CorteDiurna.jpg';
import fundoCorteOutonal from '/assets/CorteOutonal.jpg';

const cortesDados = {
  primaveril: {
    id: 'primaveril',
    nomeMenu: 'PRIMAVERIL',
    nomeCorteGigante: 'CORTE PRIMAVERIL',
    subtitulo: 'O Eterno Reflorescer • Prythian',
    descricaoResumida: 'Refúgio de campos verdejantes, florestas encantadas e mansões em pedra branca sob a tutela do Grão-Senhor Tamlin.',
    graoSenhorNome: 'Tamlin',
    poder: 'Magia da Terra, Metamorfose & Proteção de Fronteiras',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Tamlin possui uma força descomunal ligada à terra e a capacidade de se transformar em uma fera letal. Sob sua tutela, a corte protege ferozmente suas fronteiras contra invasores de Hybern.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Inclui a imponente Mansão de Tamlin, cercada por jardins luxuriantes, fontes cristalinas e os extensos campos verdejantes que guardam os segredos feéricos.',
    conteudoExtraTitulo: 'A História & Tradições',
    conteudoExtraTexto: 'A Corte Primaveril é conhecida pelas suas celebrações de renovação, como a Grande Cerimónia de Calan Mai. Embora pacífica em tempos normais, a sua geografia serve como a primeira linha de defesa estratégica de Prythian contra ameaças externas.',
    corPrimaria: '#10b981',
    corSecundaria: '#fde047',
    fundoImagem: fundoPrimaveril,
  },
  noturna: {
    id: 'noturna',
    nomeMenu: 'NOTURNA',
    nomeCorteGigante: 'CORTE NOTURNA',
    subtitulo: 'A Cidade Starlight • Velaris & Noite',
    descricaoResumida: 'O reino mais poderoso do continente, onde a luz das estrelas e as sombras dançam sob a liderança de Rhysand e Feyre.',
    graoSenhorNome: 'Rhysand & Feyre',
    poder: 'Magia Estelar, Ilusões & Poderes Mentais Ancestrais',
    caixaTopoTitulo: 'Os Grão-Senhores',
    caixaTopoTexto: 'Rhysand e Feyre protegem seu povo nas sombras e na luz, unindo o poder estelar de Velaris a uma força inabalável de justiça e união entre todas as cortes.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Abriga a deslumbrante Velaris, a Cidade Starlight, além da formidável Casa do Vento esculpida nos penhascos altíssimos e os palácios de sombras.',
    conteudoExtraTitulo: 'A Verdadeira Face da Noite',
    conteudoExtraTexto: 'Por detrás da fachada temida que mantinha perante o resto de Prythian, a Corte Noturna abriga a sociedade mais avançada, artística e acolhedora de todo o mundo feérico.',
    corPrimaria: '#38bdf8',
    corSecundaria: '#8ec7ff',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #040814 0%, #02040a 60%, #010103 100%)',
    fundoImagem: fundoCorteNoturna,
  },
  estival: {
    id: 'estival',
    nomeMenu: 'ESTIVAL',
    nomeCorteGigante: 'CORTE ESTIVAL',
    subtitulo: 'Palácio de Cristal • Mares Resplandecentes',
    descricaoResumida: 'Um reino deslumbrante banhado por águas cristalinas, palácios de coral e luz solar perpétua governado por Tarquin.',
    graoSenhorNome: 'Tarquin',
    poder: 'Magia de Água, Correntes & Marés',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Tarquin comanda as marés e os oceanos com sabedoria, unindo uma força fluvial formidável a uma profunda dedicação à liberdade, arte e diplomacia.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende os mares resplandecentes, ilhas paradisíacas e palácios de coral esculpidos com maravilhas arquitetónicas marinhas.',
    conteudoExtraTitulo: 'Cultura & Comércio',
    conteudoExtraTexto: 'Um ponto de encontro vibrante para trocas comerciais e culturais, onde a música e a celebração da vida marinha nunca cessam.',
    corPrimaria: '#38bdf8',
    corSecundaria: '#a2d7f1',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #0c2340 0%, #061122 60%, #02060d 100%)',
    fundoImagem: fundoCorteEstival,
  },
  diurna: {
    id: 'diurna',
    nomeMenu: 'DIURNA',
    nomeCorteGigante: 'CORTE DIURNA',
    subtitulo: 'A Luz do Conhecimento • Terras de Helion',
    descricaoResumida: 'O bastião da sabedoria, de bibliotecas perdidas e do poder luminoso do sol governado por Helion.',
    graoSenhorNome: 'Helion',
    poder: 'Magia Solar, Feitiços Ancestrais & Voo',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Helion é o senhor do feitiço e da luz solar, dono de uma elegância incomparável e de segredos ancestrais poderosos guardados na sua corte de mármore e ouro.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Abriga imponentes palácios dourados banhados pela luz do dia e vastos acervos de conhecimento esquecido pelo resto de Prythian.',
    conteudoExtraTitulo: 'O Legado Académico',
    conteudoExtraTexto: 'Reconhecida como o coração intelectual do mundo feérico, atraindo estudiosos e criaturas ávidas por desvendar os mistérios da magia antiga.',
    corPrimaria: '#fbbf24',
    corSecundaria: '#fef08a',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #221508 0%, #110a03 60%, #060301 100%)',
    fundoImagem: fundoCorteDiurna,
  },
  outonal: {
    id: 'outonal',
    nomeMenu: 'OUTONAL',
    nomeCorteGigante: 'CORTE OUTONAL',
    subtitulo: 'O Trono de Fogo e Folhas • Terras de Beron',
    descricaoResumida: 'Governada pelo severo Grão-Senhor Beron, a Corte Outonal destaca-se pelas florestas em tons de âmbar, castelos de pedra escura e um poder ancestral ligado às chamas.',
    graoSenhorNome: 'Beron Vansayre',
    poder: 'Magia das Chamas, Calor Abrasador & Fogo Ancestral',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Beron comanda o seu reino com punho de ferro e astúcia política implacável, detendo um controle formidável sobre o fogo e rajadas de energia destrutiva.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende castelos imponentes rodeados por florestas perenes de outono, onde as folhas douradas caem eternamente sob uma luz solar de entardecer.',
    conteudoExtraTitulo: 'A Dinastia Vansayre',
    conteudoExtraTexto: 'Lar de uma das famílias mais complexas e influentes de Prythian, marcada por rivalidades profundas e uma guarda feroz das suas fronteiras e segredos.',
    corPrimaria: '#d97706',
    corSecundaria: '#fbbf24',
    fundoImagem: fundoCorteOutonal, 
  },
  invernal: {
    id: 'invernal',
    nomeMenu: 'INVERNAL',
    nomeCorteGigante: 'CORTE INVERNAL',
    subtitulo: 'O Glacial Indomável • Terras de Kallias',
    descricaoResumida: 'Reino de montanhas cobertas de neve eterna, palácios de cristal gélido e ventos cortantes sob o comando de Kallias.',
    graoSenhorNome: 'Kallias',
    poder: 'Magia de Gelo, Nevascas & Frio Letal',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Kallias domina o gelo e as nevascas com poder absoluto. Sob sua carapaça fria, ele protege ferozmente seu povo e sua amada Viviane.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende os picos gélidos e intransponíveis do norte de Prythian, brilhando sob o reflexo da lua nas geleiras.',
    conteudoExtraTitulo: 'Resiliência do Norte',
    conteudoExtraTexto: 'Um território onde apenas os mais fortes sobrevivem, mantendo uma forte união interna e tradições seculares de proteção contra intempéries mágicas.',
    corPrimaria: '#38bdf8',
    corSecundaria: '#bae6fd',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #030f1c 0%, #01070e 60%, #000306 100%)',
    fundoImagem: fundoCorteInvernal,
  },
  crepuscular: {
    id: 'crepuscular',
    nomeMenu: 'CREPUSCULAR',
    nomeCorteGigante: 'CORTE CREPUSCULAR',
    subtitulo: 'O Brilho do Crepúsculo • Terras de Thesan',
    descricaoResumida: 'Um refúgio de paz e sabedoria iluminado pelos tons dourados e rosados do pôr do sol sob a tutela de Thesan.',
    graoSenhorNome: 'Thesan',
    poder: 'Magia de Cura, Ilusões & Encantos',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Thesan é o guardião de dons curativos raros e de uma beleza impressionante. Sua corte é um refúgio de paz iluminada pelos tons dourados.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Cidades esculpidas em tons dourados e mármore cor-de-rosa, banhadas pela luz eterna do entardecer feérico.',
    conteudoExtraTitulo: 'O Templo de Cura',
    conteudoExtraTexto: 'Famosa pelos seus hospitais e centros de cura avançados onde feridos de todo o continente encontram refúgio e recuperação.',
    corPrimaria: '#eab308',
    corSecundaria: '#fef08a',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #291c06 0%, #171003 60%, #0a0601 100%)',
    fundoImagem: fundoCorteCrepuscular,
  },
};

const chavesCortes = ['primaveril', 'noturna', 'estival', 'diurna', 'outonal', 'invernal', 'crepuscular'];

export function UniversoCortes({ onNavigate }) {
  const [corteAtiva, setCorteAtiva] = useState('primaveril');
  const dados = cortesDados[corteAtiva];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: '#02060d',
        color: '#f3e8ff',
        fontFamily: "'Cormorant Garamond', serif",
        boxSizing: 'border-box',
        overflowY: 'auto',
        overflowX: 'hidden',
        zIndex: 100,
      }}
    >
      {/* PRIMEIRA SECÇÃO */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          background: dados.fundoImagem 
            ? `url(${dados.fundoImagem}) center/cover no-repeat` 
            : dados.fundoPagina,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          padding: '32px 64px',
        }}
      >
        <header style={{ position: 'relative', zIndex: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => onNavigate?.('welcome')}>
          </div>

          <nav style={{ display: 'flex', gap: '32px', fontSize: '12px', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#ffffff', fontFamily: "'Cinzel', serif", fontWeight: '700', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 20px rgba(0,0,0,0.8)' }}>
            {chavesCortes.map((key) => {
              const item = cortesDados[key];
              const ativo = corteAtiva === key;
              return (
                <span
                  key={key}
                  onClick={() => setCorteAtiva(key)}
                  style={{
                    cursor: 'pointer',
                    color: ativo ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    borderBottom: ativo ? `2px solid ${dados.corPrimaria}` : 'none',
                    paddingBottom: '2px',
                    transition: 'all 0.3s',
                    textShadow: '0 2px 10px rgba(0,0,0,0.95)',
                  }}
                >
                  {item.nomeMenu}
                </span>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span 
              onClick={() => onNavigate?.('welcome')} 
              style={{ fontSize: '13px', letterSpacing: '2px', color: '#ffffff', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.7)', paddingBottom: '2px', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
            >
              Início
            </span>
          </div>
        </header>

        <main style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div
            key={corteAtiva + '-hero'}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: dados.corSecundaria, marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 0 15px rgba(232, 121, 249, 0.8), 0 2px 10px rgba(0,0,0,0.95)' }}>
              ✦ {dados.subtitulo} ✦
            </div>

            <h1
              style={{
                fontSize: 'clamp(50px, 7vw, 84px)',
                fontWeight: '700',
                letterSpacing: '6px',
                margin: '0 0 20px 0',
                lineHeight: '1.05',
                color: '#ffffff',
                fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
                textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px ' + dados.corPrimaria,
              }}
            >
              {dados.nomeCorteGigante}
            </h1>

            <p style={{ fontSize: '17px', lineHeight: '1.7', color: '#ffffff', maxWidth: '750px', margin: '0 auto 20px auto', letterSpacing: '0.6px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', textShadow: '0 2px 12px rgba(0,0,0,0.98), 0 0 15px rgba(0,0,0,0.9)' }}>
              {dados.descricaoResumida}
            </p>

            <div style={{ fontSize: '15px', color: dados.corSecundaria, fontFamily: "'Cinzel', serif", fontStyle: 'italic', fontWeight: '700', textShadow: '0 0 15px rgba(232, 121, 249, 0.9), 0 2px 10px rgba(0,0,0,0.95)' }}>
              ✦ {dados.poder}
            </div>
          </motion.div>
        </main>

        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', paddingBottom: '10px' }}>
          <span style={{ fontSize: '12px', letterSpacing: '2.5px', color: '#ffffff', fontStyle: 'italic', fontFamily: "'Cinzel', serif", textShadow: '0 2px 12px rgba(0,0,0,0.98)', fontWeight: '600' }}>
            ↓ Role para baixo para ler mais sobre a corte
          </span>
        </div>
      </div>

      {/* SEGUNDA SECÇÃO */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          width: '100%',
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #02060d 0%, #050b14 100%)',
          padding: '80px 64px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontFamily: "'Cinzel', serif", color: dados.corSecundaria, letterSpacing: '4px', marginBottom: '80px', textShadow: `0 0 20px ${dados.corPrimaria}66` }}>
          — LORE & DOMÍNIO DA {dados.nomeCorteGigante} —
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', width: '100%', maxWidth: '1200px', gap: '40px', position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaTopoTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: '#ffffff', fontStyle: 'italic', marginBottom: '16px', display: 'block', letterSpacing: '1px' }}>
              ({dados.graoSenhorNome})
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.caixaTopoTexto}
            </p>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '90px', color: dados.corSecundaria, fontSize: '24px', opacity: 0.6 }}>
            →
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaBaixoTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.caixaBaixoTexto}
            </p>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '90px', color: dados.corSecundaria, fontSize: '24px', opacity: 0.6 }}>
            →
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.conteudoExtraTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.conteudoExtraTexto}
            </p>
          </motion.div>
        </div>

        <footer style={{ width: '100%', maxWidth: '1100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '100px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '12px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(216, 180, 254, 0.6)' }}>
            • {dados.nomeCorteGigante} •
          </div>
        </footer>
      </div>

      {/* TERCEIRA SECÇÃO (SE APLICÁVEL) */}
      {corteAtiva === 'primaveril' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100vh',
            background: `url('/assets/LagodasEstrelas.jpg') center/cover no-repeat`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxSizing: 'border-box',
            padding: '32px 64px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1000px' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: '#fde047', marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 2px 15px rgba(0,0,0,0.95), 0 0 25px rgba(0,0,0,0.8)' }}>
              ✦ SANTUÁRIO SECRETO • CORTE PRIMAVERIL ✦
            </div>
            <h2 style={{ fontSize: 'clamp(45px, 6vw, 76px)', fontWeight: '700', letterSpacing: '5px', margin: '0', lineHeight: '1.1', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px #38bdf8' }}>
              LAGO DAS ESTRELAS
            </h2>
          </motion.div>
        </div>
      )}

      {corteAtiva === 'noturna' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100vh',
            background: `url('/assets/CasadoVento.jpg') center/cover no-repeat`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxSizing: 'border-box',
            padding: '32px 64px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1000px' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: '#e879f9', marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 2px 15px rgba(0,0,0,0.95), 0 0 25px rgba(0,0,0,0.8)' }}>
              ✦ A CASA DO VENTO • CORTE NOTURNA ✦
            </div>
            <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: '700', letterSpacing: '5px', margin: '0', lineHeight: '1.1', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px #38bdf8' }}>
              CASA DO VENTO
            </h2>
          </motion.div>
        </div>
      )}
    </div>
  );
}