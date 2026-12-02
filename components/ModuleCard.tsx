import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import { CourseModule } from '@/data/courseData';
import { COR_MODULO } from '@/components/rio/cores';
import { CantosDeCorte } from '@/components/rio/Rio';

export default function ModuleCard({ module }: { module: CourseModule }) {
  const cor = COR_MODULO[module.id] ?? COR_MODULO[1];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-linha bg-cartao transition-all duration-500 ease-fluid hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10">
      <CantosDeCorte />
      {/* Faixa da cor do módulo, com o número grande vazado */}
      <div className={`relative flex items-end justify-between overflow-hidden px-6 pb-4 pt-6 ${cor.preenche} ${cor.sobre}`}>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] opacity-80">
          {cor.nome} · {module.hours} horas
        </span>
        <span aria-hidden className="pointer-events-none -mb-8 -mr-2 font-display text-[7.5rem] font-extrabold leading-none tracking-tighter opacity-25 transition-transform duration-700 ease-fluid group-hover:-translate-y-2">
          0{module.id}
        </span>
        <svg aria-hidden viewBox="0 0 400 20" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-4 w-full text-cartao">
          <path d="M0 20V12C40 12 50 2 100 2s60 14 100 14 60-14 100-14 60 10 100 10v8Z" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
        <span className={`font-mono text-xs font-semibold ${cor.texto}`}>{module.badge}</span>
        <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-tinta">{module.subtitle}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-tinta-2">{module.shortDescription}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {module.keyTopics.slice(0, 3).map((topic) => (
            <li key={topic} className="rounded-lg border border-linha bg-painel px-2.5 py-1 font-mono text-xs text-tinta-2">
              {topic.replace('-', ' ')}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <Link
            href={`/modulo/${module.id}`}
            className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-tinta px-4 py-3 text-sm font-bold text-fundo transition-transform duration-300 ease-fluid active:scale-[0.97]"
          >
            Entrar no módulo
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-45" />
          </Link>
          <Link
            href={`/modulo/${module.id}/apostila`}
            title="Apostila completa para leitura na tela e impressão"
            className="inline-flex items-center gap-1.5 rounded-full border border-linha-forte px-4 py-3 text-sm font-bold text-tinta transition-colors hover:bg-painel"
          >
            <FileText className="h-4 w-4" />
            Apostila
          </Link>
        </div>
      </div>
    </article>
  );
}
