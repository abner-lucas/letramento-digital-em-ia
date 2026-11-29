'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useSecaoAtiva } from '@/components/movimento/Navegacao';
import AlternarTema from '@/components/rio/AlternarTema';
import { EASE } from '@/components/rio/Rio';

const navLinks = [
  { label: 'Início', href: '/', id: 'inicio' },
  { label: 'Módulos', href: '/#modulos', id: 'modulos' },
  { label: 'Método', href: '/#metodologia', id: 'metodologia' },
  { label: 'Apostilas', href: '/#apostilas', id: 'apostilas' },
  { label: 'Dúvidas', href: '/#faq', id: 'faq' },
  { label: 'Professor', href: '/plano/modulo-1', id: 'professor' },
];

/** Marca: duas fichas de token encaixadas, "IA" em destaque. */
export function Marca({ compacta = false }: { compacta?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="flex items-center font-mono text-[11px] font-bold">
        <span className="grid h-8 place-items-center rounded-l-lg bg-tinta pl-2 pr-1 text-fundo">le</span>
        <span className="ml-[2px] grid h-8 place-items-center rounded-r-lg bg-tucupi pl-1 pr-2 text-sobre-destaque">IA</span>
      </span>
      {!compacta && (
        <span className="font-display text-[15px] font-extrabold leading-none tracking-tight text-tinta">
          Letramento
          <span className="block text-[11px] font-medium tracking-normal text-tinta-3">digital em IA</span>
        </span>
      )}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const naInicial = pathname === '/';
  const [aberto, setAberto] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const ativa = useSecaoAtiva(naInicial ? navLinks.map((l) => l.id) : []);
  const { scrollY } = useScroll();

  // Some ao descer e volta ao subir: mais espaço para ler.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const anterior = scrollY.getPrevious() ?? 0;
    setOculto(y > anterior && y > 480 && !aberto);
    setRolou(y > 24);
  });

  // Menu aberto: trava a rolagem e fecha com Esc.
  useEffect(() => {
    document.documentElement.style.overflow = aberto ? 'hidden' : '';
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [aberto]);

  const estaAtivo = (id: string) => {
    if (id === 'professor') return pathname.startsWith('/plano');
    if (naInicial) return ativa === id || (id === 'inicio' && !ativa);
    return id === 'modulos' && (pathname.startsWith('/modulo') || pathname.startsWith('/apostila'));
  };

  return (
    <>
      <motion.header
        animate={{ y: oculto ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
        className="fixed inset-x-0 top-0 z-40 print:hidden"
      >
        <div
          className={`mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-500 ease-fluid sm:mx-4 lg:mx-auto ${
            rolou || aberto ? 'mx-3 border border-linha bg-fundo/85 shadow-lg shadow-black/5 backdrop-blur-xl' : 'mx-3 border border-transparent'
          }`}
        >
          <Link href="/" aria-label="Letramento Digital em IA: página inicial" className="rounded-xl">
            <Marca />
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-semibold text-tinta-2">
              {navLinks.map((link) => {
                const atual = estaAtivo(link.id);
                return (
                  <li key={link.href} className="relative">
                    {atual && (
                      <motion.span
                        layoutId="nav-ativa"
                        className="absolute inset-0 rounded-xl bg-tinta"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Link
                      href={link.href}
                      aria-current={atual ? (naInicial && link.id !== 'professor' ? 'true' : 'page') : undefined}
                      className={`relative block whitespace-nowrap rounded-xl px-3.5 py-2 transition-colors duration-200 ${
                        atual ? 'text-fundo' : 'hover:text-tinta'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <AlternarTema />
            <Link
              href="/modulo/1"
              className="group hidden items-center gap-1.5 rounded-full bg-tucupi px-4 py-2.5 text-sm font-bold text-sobre-destaque transition-transform duration-300 ease-fluid hover:-translate-y-0.5 active:scale-[0.97] sm:inline-flex"
            >
              Começar
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
            <button
              type="button"
              onClick={() => setAberto(!aberto)}
              aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={aberto}
              aria-controls="menu-movel"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-tinta text-fundo lg:hidden"
            >
              <span className="relative flex h-3 w-4 flex-col justify-between">
                <span className={`h-0.5 w-4 rounded-full bg-current transition-all duration-500 ease-fluid ${aberto ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`h-0.5 w-4 rounded-full bg-current transition-all duration-500 ease-fluid ${aberto ? 'scale-0 opacity-0' : ''}`} />
                <span className={`h-0.5 w-4 rounded-full bg-current transition-all duration-500 ease-fluid ${aberto ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Menu do celular: abre em círculo a partir do botão; só existe no DOM quando aberto */}
      <AnimatePresence>
        {aberto && (
          <motion.nav
            id="menu-movel"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.4rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.6rem) 2.4rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.4rem)' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="palco grao fixed inset-0 z-30 flex flex-col justify-center bg-fundo px-6 lg:hidden"
          >
            <ol className="mx-auto w-full max-w-sm space-y-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setAberto(false)}
                    aria-current={estaAtivo(link.id) ? 'page' : undefined}
                    className="flex items-baseline gap-4 border-b border-linha py-3 font-display text-3xl font-extrabold tracking-tight text-tinta"
                  >
                    <span className="font-mono text-sm font-medium text-destaque">{String(i + 1).padStart(2, '0')}</span>
                    <span className={estaAtivo(link.id) ? 'text-destaque' : ''}>{link.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ol>
            <motion.div
              className="mx-auto mt-8 w-full max-w-sm"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
            >
              <Link
                href="/modulo/1"
                onClick={() => setAberto(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-tucupi py-3.5 text-base font-bold text-sobre-destaque"
              >
                Começar o curso <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
