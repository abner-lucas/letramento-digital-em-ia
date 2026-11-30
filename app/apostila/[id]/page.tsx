import { notFound } from 'next/navigation';
import Link from 'next/link';
import { COURSE_MODULES, COURSE_INFO } from '@/data/courseData';
import type { Metadata } from 'next';
import { ArrowLeft, Download } from 'lucide-react';
import BotaoImprimir from '@/components/BotaoImprimir';

const PDFS: Record<number, string> = {
  1: 'modulo-1-fundamentos.pdf',
  2: 'modulo-2-complemento-ferramentas.pdf',
  3: 'modulo-3-identificacao-de-vieses.pdf',
  4: 'modulo-4-chatbot-projeto-final.pdf',
};

export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
  ];
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const m = COURSE_MODULES.find((x) => x.id === Number(id));
  return m ? { title: `Apostila do Módulo ${m.id}: ${m.subtitle}`, description: m.shortDescription } : {};
}

export default async function ApostilaPage({ params }: Props) {
  const { id } = await params;
  const moduleId = parseInt(id, 10);
  const currentModule = COURSE_MODULES.find((m) => m.id === moduleId);

  if (!currentModule) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-cartao-2 text-tinta print:bg-cartao print:text-sobre-destaque">
      {/* Top action bar - Hidden when printing */}
      <div className="sticky top-0 z-50 palco grao bg-fundo text-tinta px-4 py-3 border-b border-linha shadow-md print:hidden flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/modulo/${currentModule.id}`}
            className="min-h-10 flex items-center gap-1.5 text-sm font-semibold text-tinta-2 hover:text-tinta transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Módulo</span>
          </Link>
          <span className="text-tinta-2">|</span>
          <span className="text-sm text-tinta-3">
            Apostila Oficial · Módulo {currentModule.id}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/apostilas/${PDFS[currentModule.id]}`}
            download
            className="hidden sm:flex min-h-10 px-4 py-1.5 text-sm font-semibold text-tinta palco bg-painel hover:bg-cartao-2 rounded-lg transition-colors items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-destaque" />
            <span>PDF oficial</span>
          </a>
          <BotaoImprimir />
        </div>
      </div>



      {/* Main Printable Document Layout */}
      <main id="conteudo-principal" className="max-w-4xl mx-auto p-6 sm:p-12 my-6 bg-cartao shadow-lg rounded-xl print:shadow-none print:m-0 print:p-0 print:max-w-none print:rounded-none">
        {/* Institutional Header */}
        <header className="border-b-2 border-destaque/50 pb-4 mb-6">
          <div className="text-xs font-bold text-destaque tracking-wider uppercase mb-1">
            Governo do Pará · PRODEPA · iSACI · IFPA · UFPA/SIMBIC
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-tinta mb-1">
            {currentModule.title}: {currentModule.subtitle}
          </h1>
          <p className="text-base text-tinta-2 mb-3">
            Curso de Letramento Digital em Inteligência Artificial · Belém, Pará · 2026
          </p>
          <div className="bg-painel border border-linha rounded-lg p-3.5 text-sm text-tinta-2 leading-relaxed">
            <p><strong>Autor e tutor do curso:</strong> {COURSE_INFO.author} ({COURSE_INFO.institution})</p>
            <p><strong>Carga Horária:</strong> {currentModule.hours} horas | <strong>Comunidade:</strong> {COURSE_INFO.locations}</p>
          </div>
        </header>

        {/* Overview */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-destaque border-b border-linha pb-1.5 mb-3">
            Visão Geral do Módulo
          </h2>
          <p className="text-[15px] sm:text-base text-tinta-2 leading-relaxed">
            {currentModule.shortDescription}
          </p>
        </section>

        {/* Sections */}
        <section className="mb-8 space-y-6">
          <h2 className="text-xl font-bold text-destaque border-b border-linha pb-1.5">
            Conteúdo Programático Completo
          </h2>
          {currentModule.sections.map((section, idx) => (
            <article key={idx} className="space-y-3 pt-2">
              <h3 className="text-lg font-bold text-tinta">
                {section.title}
              </h3>
              {section.subtitle && (
                <p className="text-sm font-semibold text-tinta-3">
                  {section.subtitle}
                </p>
              )}
              {section.content.map((p, pIdx) => (
                <p key={pIdx} className="text-[15px] sm:text-base text-tinta-2 leading-relaxed">
                  {p}
                </p>
              ))}

              {section.analogy && (
                <div className="bg-destaque/10 border border-destaque/25 rounded-lg p-4 my-2 text-sm text-tinta">
                  <div className="font-bold text-destaque mb-1">
                    Metáfora Didática: {section.analogy.title}
                  </div>
                  <p className="leading-relaxed">{section.analogy.description}</p>
                </div>
              )}

              {section.table && (
                <div className="overflow-x-auto my-3">
                  <table className="w-full text-left text-sm border border-linha">
                    <thead className="bg-cartao-2 border-b border-linha">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-2.5 border-r border-linha font-semibold text-tinta">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-linha">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-2.5 border-r border-linha text-tinta-2">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </article>
          ))}
        </section>

        {/* Practical Mission */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-destaque border-b border-linha pb-1.5 mb-3">
            Missão Prática de Campo
          </h2>
          <h3 className="text-base font-bold text-tinta mb-2">
            {currentModule.practicalMission.title}
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-tinta-2">
            {currentModule.practicalMission.steps.map((step, sIdx) => (
              <li key={sIdx} className="leading-relaxed">{step}</li>
            ))}
          </ul>
        </section>

        {/* Formative Quiz */}
        <section className="mb-8 space-y-4">
          <h2 className="text-xl font-bold text-destaque border-b border-linha pb-1.5">
            Avaliação Formativa e Gabarito Pedagógico
          </h2>
          {currentModule.quiz.map((q, qIdx) => (
            <div key={q.id || qIdx} className="bg-painel border border-linha rounded-lg p-4 text-sm space-y-2">
              <p className="font-semibold text-tinta text-[15px]">
                Questão {qIdx + 1}: {q.question}
              </p>
              <div className="space-y-1 pl-2">
                {q.options.map((opt) => (
                  <div key={opt.label} className="text-tinta-2">
                    ({opt.label}) {opt.text}
                  </div>
                ))}
              </div>
              <div className="text-destaque font-semibold pt-2 border-t border-linha">
                Gabarito Oficial: Alternativa {q.correctAnswer}
              </div>
              <p className="text-tinta-2 italic leading-relaxed">
                Justificativa didática: {q.explanation}
              </p>
            </div>
          ))}
        </section>

        {/* Printable Footer */}
        <footer className="pt-6 border-t border-linha text-center text-sm text-tinta-3">
          <p>Curso de Letramento Digital em IA · Belém, Pará · 2026</p>
          <p>Material didático oficial para uso educacional e comunitário livre.</p>
        </footer>
      </main>
    </div>
  );
}

