import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { COURSE_INFO } from '@/data/courseData';
import { Marca } from '@/components/Navbar';

const LINKS = [
  { titulo: 'Módulos', itens: [
    { r: 'Módulo 1 · Fundamentos da IA', h: '/modulo/1' },
    { r: 'Módulo 2 · Engenharia de prompts', h: '/modulo/2' },
    { r: 'Módulo 3 · Identificação de vieses', h: '/modulo/3' },
    { r: 'Módulo 4 · Seu assistente', h: '/modulo/4' },
    { r: 'Apostilas oficiais (PDF)', h: '/#apostilas' },
  ] },
  { titulo: 'Sala de aula', itens: [
    { r: 'Plano do professor · Módulo 1', h: '/plano/modulo-1' },
    { r: 'Atividades da turma · Módulo 1', h: '/plano/modulo-1/turma' },
  ] },
];

export default function Footer() {
  return (
    <footer className="px-2 pb-2 pt-3 sm:px-3 sm:pb-3 print:hidden">
      <div className="palco grao overflow-hidden rounded-[2.25rem] bg-fundo text-tinta-2">
        <div className="mx-auto max-w-6xl px-6 pt-14 sm:px-10">
          <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
            <div className="space-y-4">
              <Marca />
              <p className="max-w-md text-[15px] leading-relaxed">
                Iniciativa educacional de letramento digital crítico, ético e cidadão em inteligência artificial para a juventude e as
                comunidades da Amazônia.
              </p>
              <p className="flex items-start gap-2 text-sm text-destaque">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {COURSE_INFO.locations}
              </p>
            </div>

            {LINKS.map((grupo) => (
              <nav key={grupo.titulo} aria-label={grupo.titulo}>
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-tinta-3">{grupo.titulo}</h2>
                <ul className="mt-4 space-y-1">
                  {grupo.itens.map((l) => (
                    <li key={l.h}>
                      <Link href={l.h} className="group inline-flex min-h-9 items-center gap-1.5 text-[15px] text-tinta transition-colors hover:text-destaque">
                        {l.r}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
                {grupo.titulo === 'Sala de aula' && (
                  <div className="mt-8">
                    <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-tinta-3">Realização</h2>
                    <ul className="mt-4 space-y-2 text-sm">
                      {COURSE_INFO.promoters.map((p) => (
                        <li key={p.name}>
                          <strong className="font-semibold text-tinta">{p.name}</strong>
                          <span className="block text-tinta-3">{p.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-linha py-6 text-sm text-tinta-3 lg:flex-row lg:items-center">
            <span>Material didático de uso educacional · Belém, Pará · 2026 · Este site não coleta dados pessoais.</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Autor e tutor: {COURSE_INFO.author} ({COURSE_INFO.institution})
              </span>
              <span aria-hidden className="hidden sm:inline text-linha-forte">·</span>
              <span className="text-tinta-2">
                Site feito por <strong className="font-semibold text-tinta">Prof.º Ábner Lucas</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Palavra gigante cortada pela borda, como uma ficha de token */}
        <p aria-hidden className="select-none whitespace-nowrap px-4 text-center font-display text-[19vw] font-extrabold leading-[0.78] tracking-[-0.05em] text-tinta/[0.06] sm:text-[17vw]">
          letra<span className="text-tucupi/30">·</span>mento
        </p>
      </div>
    </footer>
  );
}
