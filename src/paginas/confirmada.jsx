import React from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion } from 'motion/react'
import Simbolo from '../marca/Simbolo.jsx'
import { iniciarPixel, evento, idDaCompra } from '../legal/pixel.js'
import { iniciarAnalitica, marcar } from '../legal/analitica.js'
import { VALOR_EUROS } from '../logica/pagamento.js'
import '../estilos/fontes.js'
import '../estilos/base.css'
import '../estilos/seccoes.css'
import '../estilos/legal.css'

/* página para onde a Stripe devolve quem pagou a pré-reserva */
function Confirmada() {
  return (
    <main className="seccao escuro confirmada">
      <div className="contentor confirmada-caixa">
        <Simbolo fundo="escuro" largura={96} desenhar />
        <motion.div className="confirmada-texto" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <p className="eyebrow">Pré-reserva confirmada</p>
          <h1>A tua licença está garantida.</h1>
          <p>Uma das 25 licenças é tua, com 50% de desconto na primeira mensalidade e as 12 formações por ano incluídas. Os 100 € saem da primeira mensalidade, que fica a 49,50 €, e são reembolsáveis após o dia do lançamento.</p>
          <p>Se escolheste Multibanco, a licença fica garantida assim que pagares a referência. Antes de 1 de dezembro enviamos-te por email os próximos passos.</p>
          <a className="botao" href="/">Voltar ao site</a>
        </motion.div>
      </div>
    </main>
  )
}

/* Purchase uma vez por sessão, mesmo que a página seja recarregada.
   Só com o id da sessão da Stripe no endereço (o Payment Link volta com ?session_id={CHECKOUT_SESSION_ID}), que é
   também o id do evento: quem abre a página sem ter passado pela Stripe não conta como compra. */
const COMPRA = idDaCompra()
iniciarPixel()
iniciarAnalitica()
try {
  if (COMPRA && !sessionStorage.getItem('n5-compra-registada')) {
    evento('Purchase', { value: VALOR_EUROS, currency: 'EUR' }, COMPRA)
    marcar('pre_reserva_paga')
    sessionStorage.setItem('n5-compra-registada', '1')
  }
} catch { /* sem armazenamento: não regista */ }

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Confirmada />
    </MotionConfig>
  </React.StrictMode>,
)
