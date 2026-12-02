import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SumarioModulo from '@/components/SumarioModulo';
import { Revelar } from '@/components/movimento/Revelar';
import type { Metadata } from 'next';
import InteractiveQuiz from '@/components/InteractiveQuiz';
import TokenVisualizer from '@/components/TokenVisualizer';
import PacifBuilder from '@/components/PacifBuilder';
import AiTabuleiro from '@/components/AiTabuleiro';
import BiasHunter from '@/components/BiasHunter';
import ChatbotSimulator from '@/components/ChatbotSimulator';
import DecisionTreeViewer from '@/components/DecisionTreeViewer';
import { COURSE_MODULES, CourseModule } from '@/data/courseData';
import { CurvasDeNivel, Palavras } from '@/components/rio/Rio';
import { COR_MODULO } from '@/components/rio/cores';
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  BookOpen, 
  Lightbulb, 
  Compass, 
  Layers, 
  FileText,
  Sparkles,
  Share2,
  Download,
  MonitorSmartphone
} from 'lucide-react';

interface Props {
  params: Promise<{ id: string }>;
}

const PDFS: Record<number, string> = {
  1: 'modulo-1-fundamentos.pdf',
  2: 'modulo-2-complemento-ferramentas.pdf',
  3: 'modulo-3-identificacao-de-vieses.pdf',
  4: 'modulo-4-chatbot-projeto-final.pdf',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const m = COURSE_MODULES.find((x) => x.id === Number(id));
  return m ? { title: `Módulo ${m.id}: ${m.subtitle}`, description: m.shortDescription } : {};
}

export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
  ];
}

export default async function ModulePage({ params }: Props) {
  const { id } = await params;
  const moduleId = parseInt(id, 10);
  const currentModule = COURSE_MODULES.find((m) => m.id === moduleId);

  if (!currentModule) {
    notFound();
  }

  const cor = COR_MODULO[currentModule.id];
  const prevModule = COURSE_MODULES.find((m) => m.id === moduleId - 1);
  const nextModule = COURSE_MODULES.find((m) => m.id === moduleId + 1);

  return (
    <div className="min-h-screen flex flex-col bg-fundo">
      <Navbar />

      <main id="conteudo-principal" className="flex-1 flex flex-col">
      {/* Topo do módulo: painel escuro com a cor da várzea do módulo */}
      <section className="px-2 pt-20 sm:px-3 sm:pt-24">
        <div className="palco grao relative overflow-hidden rounded-[2.25rem] bg-fundo px-5 pb-10 pt-10 sm:px-10 sm:pt-14">
          <CurvasDeNivel className={`absolute inset-0 h-full w-full opacity-60 ${cor.texto}`} />
          <span aria-hidden className={`pointer-events-none absolute -right-6 -top-10 font-display text-[11rem] font-extrabold leading-none tracking-tighter opacity-20 sm:text-[16rem] ${cor.texto}`}>
            0{currentModule.id}
          </span>
          <div className="relative mx-auto max-w-6xl">
            <nav aria-label="Trilha" className="flex flex-wrap items-center gap-2 font-mono text-xs text-tinta-3">
              <Link href="/" className="hover:text-tinta">início</Link>
              <span aria-hidden>/</span>
              <Link href="/#modulos" className="hover:text-tinta">módulos</Link>
              <span aria-hidden>/</span>
              <span aria-current="page" className="text-tinta">módulo {currentModule.id}</span>
            </nav>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <span className={`inline-flex rounded-lg px-3 py-1 font-mono text-xs font-bold ${cor.preenche} ${cor.sobre}`}>
                  {cor.nome} · {currentModule.badge}
                </span>
                <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-tinta sm:text-6xl">
                  <Palavras texto={currentModule.subtitle} />
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-tinta-2 sm:text-lg">{currentModule.shortDescription}</p>
              </div>

              <div className="rounded-3xl border border-linha bg-painel/80 p-5 backdrop-blur">
                <dl className="grid grid-cols-3 gap-3 text-center">
                  <div><dt className="text-xs text-tinta-3">carga</dt><dd className="font-display text-2xl font-extrabold text-tinta">{currentModule.hours}h</dd></div>
                  <div><dt className="text-xs text-tinta-3">seções</dt><dd className="font-display text-2xl font-extrabold text-tinta">{currentModule.sections.length}</dd></div>
                  <div><dt className="text-xs text-tinta-3">quiz</dt><dd className="font-display text-2xl font-extrabold text-tinta">1</dd></div>
                </dl>
                <div className="mt-4 grid gap-2">
                  {currentModule.id === 1 && (
                    <Link
                      href="/modulo/1/turma"
                      className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-tucupi px-4 text-sm font-bold text-sobre-destaque transition-transform duration-300 ease-fluid active:scale-[0.97]"
                    >
                      <MonitorSmartphone className="h-4 w-4" />
                      Atividades da turma (sala de aula)
                    </Link>
                  )}
                  <Link
                    href={`/modulo/${currentModule.id}/apostila`}
                    className={
                      currentModule.id === 1
                        ? 'flex min-h-11 items-center justify-center gap-2 rounded-full border border-linha-forte px-4 text-sm font-bold text-tinta transition-colors hover:bg-cartao'
                        : 'flex min-h-11 items-center justify-center gap-2 rounded-full bg-tucupi px-4 text-sm font-bold text-sobre-destaque transition-transform duration-300 ease-fluid active:scale-[0.97]'
                    }
                  >
                    <FileText className="h-4 w-4" />
                    Apostila (ler na tela / imprimir)
                  </Link>
                  <a
                    href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/apostilas/${PDFS[currentModule.id]}`}
                    download
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-linha-forte px-4 text-sm font-bold text-tinta transition-colors hover:bg-cartao"
                  >
                    <Download className="h-4 w-4" />
                    {currentModule.id === 2 ? 'PDF oficial (complemento)' : 'Baixar PDF oficial'}
                  </a>
                </div>
              </div>
            </div>

            <nav aria-label="Módulos do curso" className="mt-10 flex flex-wrap gap-2 border-t border-linha pt-6">
              {COURSE_MODULES.map((m) => (
                <Link
                  key={m.id}
                  href={`/modulo/${m.id}`}
                  aria-current={m.id === currentModule.id ? 'page' : undefined}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-colors ${
                    m.id === currentModule.id ? `${COR_MODULO[m.id].preenche} ${COR_MODULO[m.id].sobre}` : 'border border-linha text-tinta-2 hover:bg-cartao'
                  }`}
                >
                  módulo {m.id}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Main Lesson Body */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Render each pedagogical section */}
            {currentModule.sections.map((section, idx) => (
              <Revelar
                como="article"
                key={section.id}
                id={section.id}
                className="bg-cartao rounded-2xl p-6 sm:p-8 border border-linha shadow-xs scroll-mt-24 space-y-6"
              >
                {/* Section Header */}
                <div>
                  {section.tag && (
                    <span className="text-xs font-bold text-destaque uppercase tracking-wider block mb-1.5">
                      {section.tag}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-tinta">
                    {section.title}
                  </h2>
                  {section.subtitle && (
                    <p className="text-sm sm:text-base text-tinta-3 mt-1">
                      {section.subtitle}
                    </p>
                  )}
                </div>

                {/* Section Paragraphs */}
                <div className="space-y-4 text-[15px] sm:text-base text-tinta-2 leading-relaxed">
                  {section.content.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Pedagogical Analogy Box (Signature feature from the slides) */}
                {section.analogy && (
                  <div className="p-5 bg-destaque/10 rounded-xl border border-destaque/25 text-sm sm:text-[15px]">
                    <div className="flex items-center gap-2 font-bold text-tinta mb-1.5">
                      <Lightbulb className="w-4 h-4 text-destaque shrink-0" />
                      <span>{section.analogy.title}</span>
                    </div>
                    <p className="text-tinta-2 leading-relaxed">
                      {section.analogy.description}
                    </p>
                  </div>
                )}

                {/* Highlight Callout */}
                {section.highlight && (
                  <div className="p-4 sm:p-5 bg-painel rounded-xl border border-linha text-sm sm:text-[15px] font-medium text-tinta leading-relaxed">
                    {section.highlight}
                  </div>
                )}

                {/* Comparison or Code / Prompt Box */}
                {section.codeOrPrompt && (
                  <div className="space-y-3">
                    <h4 className="text-xs sm:text-sm font-bold text-tinta uppercase tracking-wide">
                      {section.codeOrPrompt.title}
                    </h4>

                    {section.codeOrPrompt.badExample && (
                      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-sm">
                        <span className="font-bold text-red-800 dark:text-red-200 block mb-1">
                          ✕ Antes do Refino (Comando Fraco / Alucinação Provável):
                        </span>
                        <p className="text-red-800 dark:text-red-200 font-mono whitespace-pre-wrap leading-relaxed">
                          {section.codeOrPrompt.badExample}
                        </p>
                      </div>
                    )}

                    {section.codeOrPrompt.goodExample && (
                      <div className="p-4 bg-destaque/10 border border-destaque/25 rounded-lg text-sm">
                        <span className="font-bold text-destaque block mb-1">
                          ✓ Depois do Refino (Comando Blindado):
                        </span>
                        <p className="text-tinta font-mono whitespace-pre-wrap leading-relaxed">
                          {section.codeOrPrompt.goodExample}
                        </p>
                      </div>
                    )}

                    {section.codeOrPrompt.raw && (
                      <div className="p-4 palco grao bg-fundo text-tinta rounded-lg border border-linha text-sm font-mono whitespace-pre-wrap leading-relaxed">
                        {section.codeOrPrompt.raw}
                      </div>
                    )}

                    {section.codeOrPrompt.explanation && (
                      <p className="text-sm text-tinta-3 italic">
                        {section.codeOrPrompt.explanation}
                      </p>
                    )}
                  </div>
                )}

                {/* Data Table */}
                {section.table && (
                  <div>
                    {/* Celular: um cartão por linha, com o rótulo de cada coluna */}
                    <ul className="space-y-2 sm:hidden">
                      {section.table.rows.map((row, rIdx) => (
                        <li key={rIdx} className="rounded-lg border border-linha bg-painel/50 p-3 text-sm">
                          <p className="font-semibold leading-snug text-tinta">{row[0]}</p>
                          <dl className="mt-2 space-y-1.5">
                            {row.slice(1).map((cell, cIdx) => (
                              <div key={cIdx}>
                                <dt className="text-xs font-semibold uppercase text-tinta-3">{section.table!.headers[cIdx + 1]}</dt>
                                <dd className="leading-relaxed text-tinta-2">{cell}</dd>
                              </div>
                            ))}
                          </dl>
                        </li>
                      ))}
                    </ul>
                    <table className="hidden w-full text-left text-sm border border-linha rounded-lg overflow-hidden sm:table">
                      <thead className="bg-cartao-2 text-tinta font-semibold uppercase text-xs border-b border-linha">
                        <tr>
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-3 px-4 align-bottom">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-linha-suave">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-painel/70">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 align-top leading-relaxed ${
                                  cIdx === 0 ? 'min-w-[13rem] font-semibold text-tinta' : 'min-w-[7rem] text-tinta-2'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Tips bullet list */}
                {section.tips && (
                  <div className="p-4 sm:p-5 bg-painel rounded-lg border border-linha space-y-2.5">
                    <span className="text-sm font-bold text-tinta block">
                      Diretrizes Práticas:
                    </span>
                    <ul className="space-y-2 text-sm sm:text-[15px] text-tinta-2">
                      {section.tips.map((tip, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-destaque shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Revelar>
            ))}

            {/* Embedded Specialized Interactive Tool by Module */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-tinta mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-destaque" />
                <span>Ferramenta Interativa Prática do Módulo {currentModule.id}</span>
              </h3>

              {currentModule.id === 1 && (
                <div className="space-y-6">
                  <TokenVisualizer />
                  {/* Subpáginas estáticas do Módulo 1 (public/modulo-1): abrem em tela cheia */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { href: 'como-a-ia-escreve.html', rotulo: 'Apresentação interativa', titulo: 'Por dentro de uma IA que escreve', texto: 'Do prompt à palavra sorteada, em 9 etapas: tokens, números, atenção, camadas, temperatura e sorteio.' },
                      { href: 'mapa-do-modelo.html', rotulo: 'Simulador', titulo: 'Mapa completo do modelo', texto: 'O diagrama inteiro do GPT‑2 com tour guiado: siga cada palavra, troque a cabeça de atenção e gere texto.' },
                    ].map((r) => (
                      <a
                        key={r.href}
                        href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/modulo-1/${r.href}`}
                        className="group flex flex-col rounded-2xl border border-linha bg-cartao p-5 transition-all duration-300 ease-fluid hover:-translate-y-1 hover:border-linha-forte"
                      >
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-destaque">{r.rotulo}</span>
                        <span className="mt-2 font-display text-xl font-extrabold leading-tight text-tinta">{r.titulo}</span>
                        <span className="mt-2 text-sm leading-relaxed text-tinta-2">{r.texto}</span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-tinta">
                          Abrir <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {currentModule.id === 2 && (
                <div className="space-y-8">
                  <PacifBuilder />
                  <AiTabuleiro />
                </div>
              )}
              {currentModule.id === 3 && <BiasHunter />}
              {currentModule.id === 4 && (
                <div className="space-y-8">
                  <DecisionTreeViewer />
                  <ChatbotSimulator />
                </div>
              )}
            </div>

            {/* Formative Quiz */}
            <div className="pt-4">
              <InteractiveQuiz 
                questions={currentModule.quiz} 
                moduleTitle={currentModule.title} 
              />
            </div>

            {/* Official Glossary */}
            <div className="bg-cartao rounded-2xl p-6 sm:p-8 border border-linha shadow-xs space-y-5">
              <div>
                <span className="text-xs font-semibold text-destaque uppercase tracking-wider block mb-1">
                  Vocabulário Técnico
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-tinta">
                  Glossário Rápido do Módulo {currentModule.id}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentModule.glossary.map((item, gIdx) => (
                  <div key={gIdx} className="p-4 bg-painel rounded-xl border border-linha">
                    <dt className="text-sm sm:text-base font-bold text-tinta mb-1">
                      {item.term}
                    </dt>
                    <dd className="text-sm text-tinta-2 leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </div>
            </div>

            {/* Homework Mission */}
            <div className="palco grao bg-fundo text-tinta rounded-2xl p-6 sm:p-8 border border-linha space-y-5">
              <div>
                <span className="text-xs font-semibold text-destaque uppercase tracking-wider block mb-1">
                  Atividade de Fixação
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-tinta">
                  {currentModule.practicalMission.title}
                </h3>
              </div>

              <ol className="space-y-2.5 text-[15px] sm:text-base text-tinta-2 pl-5 list-decimal">
                {currentModule.practicalMission.steps.map((step, sIdx) => (
                  <li key={sIdx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>

              <blockquote className="pt-4 border-t border-linha text-[15px] sm:text-base italic text-destaque">
                &ldquo;{currentModule.practicalMission.quote}&rdquo;
              </blockquote>
            </div>

            {/* Bottom Module Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-linha">
              {prevModule ? (
                <Link
                  href={`/modulo/${prevModule.id}`}
                  className="px-5 py-3 rounded-xl border border-linha-forte text-tinta hover:bg-cartao-2 text-sm sm:text-[15px] font-semibold transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Módulo {prevModule.id}: {prevModule.subtitle}</span>
                </Link>
              ) : (
                <div />
              )}

              {nextModule ? (
                <Link
                  href={`/modulo/${nextModule.id}`}
                  className="px-6 py-3 rounded-xl bg-igarape hover:bg-igarape/90 text-white text-sm sm:text-[15px] font-semibold transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <span>Avançar para o Módulo {nextModule.id}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  href="/"
                  className="px-6 py-3 rounded-xl palco bg-fundo hover:bg-painel text-tinta text-sm sm:text-[15px] font-semibold transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <span>Concluir Curso & Voltar ao Início</span>
                  <CheckCircle2 className="w-4 h-4 text-destaque" />
                </Link>
              )}
            </div>

          </div>

          {/* Sticky Sidebar Navigation (Right Column) */}
          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            {/* Table of contents card */}
            <div className="bg-cartao rounded-xl p-5 border border-linha shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-linha-suave">
                <span className="text-xs font-bold text-tinta uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-destaque" />
                  <span>Nesta Aula</span>
                </span>
                <span className="text-xs font-mono text-tinta-3">
                  {currentModule.sections.length} Tópicos
                </span>
              </div>

              <SumarioModulo secoes={currentModule.sections.map(({ id, title }) => ({ id, title }))} />

              <div className="pt-3 border-t border-linha-suave flex items-center justify-end text-sm text-tinta-3">
                <Link href="/" className="text-destaque hover:underline font-semibold">
                  Voltar ao Início
                </Link>
              </div>
            </div>

            {/* Author note */}
            <div className="bg-destaque/10 rounded-xl p-5 border border-destaque/25 text-sm text-tinta-2 space-y-2">
              <span className="text-[15px] font-bold text-tinta block">
                Autor e tutor do curso
              </span>
              <p className="leading-relaxed">
                Prof. Dr. Bruno Duarte Gomes · iSACI / SIMBIC – CCAD – UFPA. Curso promovido por PRODEPA, iSACI e IFPA.
              </p>
            </div>
          </aside>

        </div>
      </div>
      </main>

      <Footer />
    </div>
  );
}
