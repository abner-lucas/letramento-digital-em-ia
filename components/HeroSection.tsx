'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { AI_TOOLS_DATA, COURSE_MODULES } from '@/data/courseData';
import { CurvasDeNivel, EASE, Etiqueta, Meandro, Palavras } from '@/components/rio/Rio';
import HeroConsole from './HeroConsole';

// Números calculados dos dados do curso (as apostilas somam 4 + 6 + 4 + 6 horas).
const totalHoras = COURSE_MODULES.reduce((soma, m) => soma + m.hours, 0);

// Na primeira visita a cortina cobre a tela por ~1,6 s: o hero entra depois dela.
const atrasoCortina = () =>
  typeof document !== 'undefined' && !document.documentElement.hasAttribute('data-visitado') ? 1.5 : 0;

const FICHAS = [
  { t: 'token', x: '6%', y: '18%', d: 0 },
  { t: 'embedding', x: '84%', y: '12%', d: 1.2 },
  { t: 'PACIF', x: '90%', y: '58%', d: 0.6 },
  { t: 'viés?', x: '3%', y: '64%', d: 1.8 },
];

export default function HeroSection() {
  const base = atrasoCortina();
  // Fichas acompanham o ponteiro (só com mouse), em sentido oposto ao conteúdo.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const fx = useTransform(sx, (v) => v * -18);
  const fy = useTransform(sy, (v) => v * -14);

  const entrada = (atraso: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: base + atraso },
  });

  return (
    <section
      id="inicio"
      aria-label="Apresentação do curso"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative overflow-hidden px-4 pb-10 pt-28 sm:px-8 sm:pt-36"
    >
      <CurvasDeNivel className="absolute inset-0 h-full w-full text-linha-forte/70" />

      <motion.div aria-hidden style={{ x: fx, y: fy }} className="pointer-events-none absolute inset-0 hidden md:block">
        {FICHAS.map((f) => (
          <motion.span
            key={f.t}
            className="absolute rounded-xl border border-linha bg-cartao/90 px-3 py-1.5 font-mono text-sm text-tinta-2 shadow-sm backdrop-blur"
            style={{ left: f.x, top: f.y }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { delay: base + 0.8 + f.d * 0.2, duration: 0.6 },
              scale: { delay: base + 0.8 + f.d * 0.2, duration: 0.6, ease: EASE },
              y: { duration: 6 + f.d, repeat: Infinity, ease: 'easeInOut', delay: f.d },
            }}
          >
            {f.t}
          </motion.span>
        ))}
      </motion.div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...entrada(0)}>
          <Etiqueta numero="00">Governo do Pará · PRODEPA · iSACI · IFPA</Etiqueta>
        </motion.div>

        <h1 className="mt-6 max-w-5xl font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-tinta sm:text-7xl lg:text-[5.6rem]">
          <Palavras texto="O futuro da inteligência artificial começa na" inicio={base / 0.045} />
          <span className="relative inline-block">
            <Palavras texto="Amazônia." inicio={base / 0.045 + 7} className="text-destaque" />
            <Meandro className="absolute -bottom-3 left-0 !max-w-none" />
          </span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <motion.p {...entrada(0.5)} className="max-w-xl text-lg leading-relaxed text-tinta-2 sm:text-xl">
            Abra a caixa-preta dos modelos de linguagem, comande com a matriz PACIF, audite vieses e construa assistentes
            para resolver problemas reais dos bairros de Belém.
          </motion.p>
          <motion.div {...entrada(0.65)} className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/modulo/1"
              className="group inline-flex items-center gap-2 rounded-full bg-tucupi px-6 py-3.5 text-base font-bold text-sobre-destaque shadow-lg shadow-tucupi/25 transition-transform duration-300 ease-fluid hover:-translate-y-0.5 active:scale-[0.97]"
            >
              Começar o curso
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
            <Link
              href="/#apostilas"
              className="inline-flex items-center gap-2 rounded-full border border-linha-forte bg-cartao px-6 py-3.5 text-base font-bold text-tinta transition-colors hover:bg-cartao-2"
            >
              <FileText className="h-5 w-5" />
              Apostilas em PDF
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 56, clipPath: 'inset(8% 6% 0% 6% round 48px)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 32px)' }}
          transition={{ duration: 1.1, ease: EASE, delay: base + 0.8 }}
          className="palco grao mt-14 rounded-[2rem] bg-fundo p-3 shadow-2xl shadow-black/20 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between px-2 font-mono text-xs text-tinta-3">
            <span className="flex items-center gap-2">
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-urucum" />
                <span className="h-2.5 w-2.5 rounded-full bg-tucupi" />
                <span className="h-2.5 w-2.5 rounded-full bg-igarape" />
              </span>
              laboratório ao vivo
            </span>
            <span>experimente →</span>
          </div>
          <HeroConsole />
        </motion.div>

        {/* Números conferidos nas apostilas */}
        <motion.dl
          initial="oculto"
          whileInView="visivel"
          viewport={{ once: true }}
          variants={{ visivel: { transition: { staggerChildren: 0.08 } } }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-linha bg-linha sm:grid-cols-4"
        >
          {[
            { valor: `${COURSE_MODULES.length}`, unidade: 'módulos', rotulo: `${totalHoras} horas de formação prática` },
            { valor: '0', unidade: 'reais', rotulo: 'Gratuito, direto pelo celular' },
            { valor: '5', unidade: 'letras', rotulo: 'P·A·C·I·F: a matriz dos bons comandos' },
            { valor: `${AI_TOOLS_DATA.length}`, unidade: 'IAs', rotulo: 'Gratuitas, comparadas no Módulo 2' },
          ].map((m) => (
            <motion.div
              key={m.rotulo}
              className="flex flex-col bg-cartao p-5 sm:p-6"
              variants={{ oculto: { opacity: 0, y: 16 }, visivel: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
            >
              <dt className="order-2 mt-1 text-sm text-tinta-3">{m.rotulo}</dt>
              <dd className="order-1 flex items-baseline gap-2 font-display text-4xl font-extrabold tracking-tight text-tinta sm:text-5xl">
                {m.valor}
                <span className="font-mono text-sm font-medium text-destaque">{m.unidade}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
