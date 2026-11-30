'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/** Curva de movimento do site: entrada rápida, chegada suave. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Etiqueta de seção: uma ficha de token cortada ao meio (como a mandioca
 * ralada da apostila) seguida do nome da seção, que se revela da esquerda.
 */
export function Etiqueta({ numero, children }: { numero: string; children: React.ReactNode }) {
  return (
    <motion.span
      className="inline-flex items-center gap-3 font-mono text-[13px] font-medium text-tinta-2"
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: '-40px' }}
    >
      <span aria-hidden className="relative inline-flex h-7 items-center">
        <motion.span
          className="inline-flex h-7 items-center rounded-l-lg border border-r-0 border-destaque/50 bg-destaque/10 pl-2 pr-1 text-destaque"
          variants={{ oculto: { x: 6 }, visivel: { x: 0, transition: { duration: 0.6, ease: EASE, delay: 0.15 } } }}
        >
          {numero.slice(0, 1)}
        </motion.span>
        <motion.span
          className="ml-[3px] inline-flex h-7 items-center rounded-r-lg border border-l-0 border-destaque/50 bg-destaque/10 pl-1 pr-2 text-destaque"
          variants={{ oculto: { x: -6 }, visivel: { x: 0, transition: { duration: 0.6, ease: EASE, delay: 0.15 } } }}
        >
          {numero.slice(1)}
        </motion.span>
      </span>
      <motion.span
        variants={{ oculto: { clipPath: 'inset(0 100% 0 0)' }, visivel: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.7, ease: EASE, delay: 0.25 } } }}
      >
        {children}
        <span aria-hidden className="pisca ml-0.5 text-destaque">▍</span>
      </motion.span>
    </motion.span>
  );
}

/** Título que entra palavra por palavra, por trás de uma máscara. */
export function Palavras({ texto, inicio = 0, className }: { texto: string; inicio?: number; className?: string }) {
  return (
    <motion.span className={className} initial="oculto" whileInView="visivel" viewport={{ once: true, margin: '-40px' }}>
      {texto.split(' ').map((p, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ oculto: { y: '110%' }, visivel: { y: '0%', transition: { duration: 0.8, ease: EASE, delay: (inicio + i) * 0.045 } } }}
          >
            {p}
            {' '}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Cabeçalho de seção: etiqueta + título palavra a palavra + texto. */
export function TituloSecao({
  numero,
  rotulo,
  titulo,
  texto,
  centro = false,
}: {
  numero: string;
  rotulo: string;
  titulo: string;
  texto?: string;
  centro?: boolean;
}) {
  return (
    <header className={centro ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Etiqueta numero={numero}>{rotulo}</Etiqueta>
      <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-tinta sm:text-5xl">
        <Palavras texto={titulo} />
      </h2>
      {texto && (
        <motion.p
          className="mt-4 text-base leading-relaxed text-tinta-2 sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
        >
          {texto}
        </motion.p>
      )}
    </header>
  );
}

/**
 * Seção que "se abre" com a rolagem: recorte arredondado que cresce e leve subida.
 * A transição termina quando o topo da seção chega a 65% da tela.
 */
export function Secao({
  id,
  palco = false,
  className = '',
  children,
}: {
  id?: string;
  palco?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.65'] });
  const recorte = useTransform(
    scrollYProgress,
    [0, 1],
    palco ? ['inset(5% 4% 0% 4% round 64px)', 'inset(0% 0% 0% 0% round 36px)'] : ['inset(3% 2% 0% 2% round 48px)', 'inset(0% 0% 0% 0% round 0px)'],
  );
  const y = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0.65, 1]);

  return (
    <section ref={ref} id={id} className={palco ? 'px-2 py-3 sm:px-3' : ''}>
      <motion.div
        style={reduzir ? undefined : { clipPath: recorte, y, opacity }}
        className={palco ? `palco grao overflow-hidden rounded-[2.25rem] bg-fundo py-16 sm:py-24 ${className}` : `py-16 sm:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">{children}</div>
      </motion.div>
    </section>
  );
}

/** Meandro de rio que se desenha: divisor e conector do conceito gráfico. */
export function Meandro({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 24" fill="none" aria-hidden className={`h-6 w-full max-w-xs text-destaque ${className}`}>
      <motion.path
        d="M2 12C30 12 34 3 62 3s34 18 62 18 34-18 62-18 34 18 62 18 34-9 70-9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/** Curvas de nível da várzea, ao fundo. Decoração pura. */
export function CurvasDeNivel({ className = '' }: { className?: string }) {
  const curvas = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden className={`deriva pointer-events-none ${className}`}>
      {curvas.map((i) => (
        <path
          key={i}
          d={`M-50 ${120 + i * 58} C 180 ${40 + i * 62}, 360 ${260 + i * 50}, 600 ${150 + i * 56} S 980 ${60 + i * 64}, 1260 ${200 + i * 52}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
          opacity={i % 3 === 0 ? 0.55 : 0.3}
        />
      ))}
    </svg>
  );
}

/** Cantos de corte (marcas de impressão) que aparecem no hover do cartão-pai `group`. */
export function CantosDeCorte() {
  const base = 'pointer-events-none absolute h-3 w-3 border-destaque opacity-0 transition-all duration-500 ease-fluid group-hover:opacity-100 group-focus-within:opacity-100';
  return (
    <span aria-hidden>
      <span className={`${base} left-3 top-3 border-l-2 border-t-2 group-hover:left-2 group-hover:top-2`} />
      <span className={`${base} right-3 top-3 border-r-2 border-t-2 group-hover:right-2 group-hover:top-2`} />
      <span className={`${base} bottom-3 left-3 border-b-2 border-l-2 group-hover:bottom-2 group-hover:left-2`} />
      <span className={`${base} bottom-3 right-3 border-b-2 border-r-2 group-hover:bottom-2 group-hover:right-2`} />
    </span>
  );
}

/** Faixa infinita de termos do curso, correndo como o rio. */
export function Correnteza({ termos }: { termos: string[] }) {
  const lista = (oculta: boolean) => (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {termos.map((t, i) => (
        <li
          key={t}
          className={`whitespace-nowrap rounded-xl border px-4 py-2 font-mono text-sm ${
            i % 4 === 0 ? 'border-destaque/40 bg-destaque/10 text-destaque' : 'border-linha bg-cartao text-tinta-2'
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="faixa relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="correnteza flex w-max">
        {lista(false)}
        {lista(true)}
      </div>
    </div>
  );
}
