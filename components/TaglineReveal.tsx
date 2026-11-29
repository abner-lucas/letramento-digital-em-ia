'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Etiqueta } from '@/components/rio/Rio';

const FRASE =
  'A inteligência artificial não deve ser uma caixa preta importada. Construímos autonomia crítica, comando preciso e soluções reais com a comunidade da Amazônia.';
const DESTAQUES = new Set(['autonomia', 'crítica,', 'comunidade', 'Amazônia.']);

/** Cada palavra acende conforme a leitura avança com a rolagem. */
function Palavra({ texto, progresso, inicio, fim, parado }: { texto: string; progresso: MotionValue<number>; inicio: number; fim: number; parado: boolean }) {
  const opacidade = useTransform(progresso, [inicio, fim], parado ? [1, 1] : [0.16, 1]);
  return (
    <motion.span style={{ opacity: opacidade }} className={`mr-[0.25em] inline-block ${DESTAQUES.has(texto) ? 'text-destaque' : ''}`}>
      {texto}
    </motion.span>
  );
}

export default function TaglineReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const palavras = FRASE.split(' ');

  return (
    <section aria-label="Manifesto pedagógico" className="px-4 pb-4 pt-20 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-5xl">
        <Etiqueta numero="01">Manifesto de autonomia</Etiqueta>
        <p ref={ref} className="mt-6 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-tinta sm:text-5xl lg:text-6xl">
          {palavras.map((p, i) => (
            <Palavra key={i} texto={p} progresso={scrollYProgress} inicio={i / palavras.length} fim={(i + 1) / palavras.length} parado={!!reduzir} />
          ))}
        </p>
        <p className="mt-8 max-w-lg text-base text-tinta-3">
          Formação prática e cidadã desenvolvida por pesquisadores e educadores do Pará para democratizar a tecnologia.
        </p>
      </div>
    </section>
  );
}
