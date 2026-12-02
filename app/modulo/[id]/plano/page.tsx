import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, BookOpen, WifiOff, CheckCircle2, ClipboardList, Clock, ExternalLink, FileText, Inbox, KeyRound, MonitorSmartphone, Presentation, Sparkles, Target, Trophy, Wrench } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QRCode from '@/components/plano/QRCode';
import { Cascata, ItemCascata, Revelar } from '@/components/movimento/Revelar';
import { CurvasDeNivel, Etiqueta, Palavras } from '@/components/rio/Rio';
import { IndicadorSecoes } from '@/components/movimento/Navegacao';
import { ENCONTROS_VISIVEIS as ENCONTROS, LINKS_PROFESSOR, NOTION_URL, PLANO, SITE_URL, type Ferramenta, type Material, type Recurso } from '@/data/planoModulo1';

export function generateStaticParams() {
  return [{ id: '1' }];
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (id !== '1') return {};
  return {
    title: 'Plano de aula do Módulo 1 (Roteiro do Professor)',
    description: PLANO.resumo,
    // Sem link no site e fora dos buscadores: a página traz gabaritos.
    robots: { index: false, follow: false },
  };
}

const TURMA = '/modulo/1/turma';

const COR: Record<Ferramenta, string> = {
  Mentimeter: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
  Padlet: 'border-pink-500/30 bg-pink-500/10 text-pink-700 dark:text-pink-300',
  Kahoot: 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300',
  Site: 'border-destaque/30 bg-destaque/10 text-destaque',
  IA: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  Tokenizador: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  tldraw: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
};

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const ICONE_MATERIAL = { Apostila: FileText, Site: BookOpen, Projetar: Presentation, Offline: WifiOff } as const;

function CartaoMaterial({ m }: { m: Material }) {
  const Icone = ICONE_MATERIAL[m.tipo];
  const pdf = m.href.endsWith('.pdf') || m.href.endsWith('.html');
  const conteudo = (
    <>
      <span className="flex items-center gap-2">
        <Icone className="h-4 w-4 shrink-0 text-destaque" />
        <span className="flex-1 font-semibold text-tinta">{m.nome}</span>
        {pdf ? <ExternalLink className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0" />}
      </span>
      <span className="mt-1 block text-xs uppercase tracking-wide text-tinta-3">{m.tipo}</span>
      {m.nota && <span className="mt-1 block text-sm leading-snug text-tinta-2">{m.nota}</span>}
    </>
  );
  const classe = 'block rounded-xl border border-linha bg-fundo px-4 py-3 text-sm text-tinta transition-colors hover:border-linha-forte';
  return pdf ? (
    <a href={`${BASE}${m.href}`} target="_blank" rel="noopener noreferrer" className={classe}>
      {conteudo}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  ) : (
    <Link href={m.href} className={classe}>{conteudo}</Link>
  );
}

function CartaoRecurso({ r }: { r: Recurso }) {
  const destino = r.urlProfessor ?? r.url ?? (r.ancora ? `${TURMA}#${r.ancora}` : undefined);
  const externo = !!(r.urlProfessor ?? r.url);
  const conteudo = (
    <>
      <span className="flex items-center gap-2">
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${COR[r.ferramenta]}`}>{r.ferramenta}</span>
        <span className="flex-1 font-semibold text-tinta">{r.nome}</span>
        {destino && (externo ? <ExternalLink className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0" />)}
      </span>
      {r.acesso && <span className="mt-1.5 block text-xs leading-snug text-tinta-3">{r.acesso}</span>}
      {r.coleta && (
        <span className="mt-1 flex gap-1.5 text-xs leading-snug text-destaque/90">
          <Inbox className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {r.coleta}
        </span>
      )}
    </>
  );
  const classe = 'block rounded-lg border border-linha bg-fundo px-3.5 py-3 text-sm text-tinta transition-colors hover:border-linha-forte';
  if (!destino) return <span className={classe}>{conteudo}</span>;
  return externo ? (
    <a href={destino} target="_blank" rel="noopener noreferrer" className={classe}>
      {conteudo}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  ) : (
    <Link href={destino} className={classe}>
      {conteudo}
    </Link>
  );
}

export default async function PlanoModuloPage({ params }: Props) {
  const { id } = await params;
  if (id !== '1') {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-fundo text-tinta">
      <Navbar />
      <IndicadorSecoes
        secoes={[
          { id: 'visao-geral', rotulo: 'Visão geral' },
          { id: 'controle-ao-vivo', rotulo: 'Controle ao vivo' },
          ...ENCONTROS.map((e) => ({ id: e.id, rotulo: `Encontro ${e.numero}` })),
          { id: 'respostas', rotulo: 'Respostas dos alunos' },
        ]}
      />

      <main id="conteudo-principal" className="flex-1">
        <section id="visao-geral" className="relative overflow-hidden pt-28 sm:pt-36 pb-16 px-4 sm:px-6 lg:px-8 border-b border-linha-suave">
          <CurvasDeNivel className="absolute inset-0 h-full w-full text-linha-forte/60" />
          <div className="relative max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start">
            <Revelar>
              <nav aria-label="Trilha" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs text-tinta-3">
                <Link href="/" className="hover:text-tinta">início</Link>
                <span aria-hidden>/</span>
                <Link href="/#modulos" className="hover:text-tinta">módulos</Link>
                <span aria-hidden>/</span>
                <Link href="/modulo/1" className="hover:text-tinta">módulo 1</Link>
                <span aria-hidden>/</span>
                <span aria-current="page" className="text-tinta">plano de aula</span>
              </nav>
              <Etiqueta numero="P1">Área do professor · plano de aula</Etiqueta>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02] tracking-tight text-tinta">
                <Palavras texto={PLANO.titulo} />
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-tinta-2">{PLANO.resumo}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={TURMA} className="group inline-flex items-center gap-2 rounded-full bg-tucupi px-5 py-3 text-sm font-bold text-sobre-destaque transition-all hover:bg-tucupi-claro active:scale-[0.98]">
                  <MonitorSmartphone className="h-4 w-4" />
                  Abrir a página da turma
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={NOTION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-linha-forte bg-cartao px-5 py-3 text-sm font-bold text-tinta transition-all hover:bg-cartao-2">
                  <ExternalLink className="h-4 w-4 text-destaque" /> Roteiro de origem no Notion
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
              <ol className="mt-10 grid max-w-2xl gap-3 border-t border-linha-suave pt-6 sm:grid-cols-3">
                {ENCONTROS.map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className="block rounded-2xl border border-linha bg-cartao p-4 transition-all duration-300 ease-fluid hover:-translate-y-0.5 hover:border-linha-forte">
                      <span className="font-mono text-xs text-destaque">Encontro {e.numero} · {e.duracao} min</span>
                      <span className="mt-1 block text-sm font-semibold leading-snug text-tinta">{e.titulo}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </Revelar>
            <Revelar atraso={0.15} className="rounded-3xl border border-linha bg-cartao p-5 text-center shadow-xl shadow-black/5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-destaque">Projete na sala</p>
              <QRCode url={`${SITE_URL}${TURMA}/`} rotulo="Página da turma: atividades no celular" tamanho={168} />
            </Revelar>
          </div>
        </section>

        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-fundo border-b border-linha-suave">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col gap-5 rounded-3xl border border-destaque/35 bg-cartao p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-destaque">Durante a aula</p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-tinta">Controle da aula</h2>
                <p className="mt-1 max-w-xl text-sm text-tinta-2">
                  Libere as atividades da página da turma uma a uma, no ritmo da aula. Funciona como um controle remoto: abra no celular e guarde nos favoritos.
                </p>
              </div>
              <Link href="/modulo/1/controle" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-tucupi px-6 font-bold text-sobre-destaque">
                Abrir o controle <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-painel border-b border-linha-suave">
          <Revelar className="max-w-6xl mx-auto flex gap-4 items-start">
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-destaque" />
            <div>
              <h2 className="text-lg font-bold text-tinta">Lógica pedagógica</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-tinta-2">{PLANO.logica}</p>
            </div>
          </Revelar>
        </section>

        {ENCONTROS.map((e, idx) => (
          <section key={e.id} id={e.id} className={`py-16 px-4 sm:px-6 lg:px-8 border-b border-linha-suave ${idx % 2 ? 'bg-painel' : 'bg-fundo'}`}>
            <div className="max-w-6xl mx-auto">
              <Revelar className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-destaque">
                  Encontro {e.numero} · {e.duracao} minutos
                </span>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-tinta [text-wrap:balance]">{e.titulo}</h2>
                <p className="mt-3 text-sm text-tinta-3">{e.topicos}</p>
              </Revelar>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Revelar className="rounded-2xl border border-linha bg-cartao p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><Target className="h-4 w-4 text-destaque" /> Objetivo</h3>
                  <p className="mt-2 text-sm leading-relaxed text-tinta-2">{e.objetivo}</p>
                </Revelar>
                <Revelar atraso={0.08} className="rounded-2xl border border-linha bg-cartao p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><Wrench className="h-4 w-4 text-destaque" /> Checklist de ferramentas (zero material físico)</h3>
                  <ul className="mt-2 space-y-1 text-sm text-tinta-2">
                    {e.ferramentas.map((f) => (
                      <li key={f} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destaque" />{f}</li>
                    ))}
                  </ul>
                </Revelar>
              </div>

              {(e.material || e.gabarito) && (
                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  {e.material && (
                    <Revelar className="rounded-2xl border border-linha bg-cartao p-5">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><BookOpen className="h-4 w-4 text-destaque" /> Material do professor</h3>
                      <div className="mt-3 grid gap-2">
                        {e.material.map((m) => <CartaoMaterial key={m.href} m={m} />)}
                      </div>
                    </Revelar>
                  )}
                  {e.gabarito && (
                    <Revelar atraso={0.08} className="rounded-2xl border border-linha bg-cartao p-5">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><KeyRound className="h-4 w-4 text-destaque" /> Gabarito e respostas esperadas</h3>
                      <div className="mt-3 space-y-4">
                        {e.gabarito.map((g) => (
                          <div key={g.titulo}>
                            <p className="text-xs font-semibold uppercase tracking-wide text-destaque">{g.titulo}</p>
                            <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-tinta-2">
                              {g.itens.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-destaque" />{i}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </Revelar>
                  )}
                </div>
              )}

              <Revelar className="mt-10">
                <div className="flex h-2 overflow-hidden rounded-full bg-cartao" aria-hidden>
                  {e.blocos.map((b, i) => (
                    <span key={b.inicio} style={{ width: `${((b.fim - b.inicio) / e.duracao) * 100}%` }} className={`${['bg-tucupi', 'bg-igarape'][i % 2]} border-r border-fundo`} />
                  ))}
                </div>
              </Revelar>

              <Cascata como="ol" className="mt-6 space-y-4">
                {e.blocos.map((b) => (
                  <ItemCascata key={b.inicio} como="li" className="grid gap-4 rounded-2xl border border-linha bg-painel p-5 sm:grid-cols-[7.5rem_1fr]">
                    <div className="flex items-start gap-2 sm:flex-col sm:gap-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-destaque">
                        <Clock className="h-3.5 w-3.5" />{b.inicio}–{b.fim} min
                      </span>
                      <span className="text-xs text-tinta-3">{b.fim - b.inicio} minutos</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-tinta">
                        {b.titulo}
                        {b.ferramenta && <span className="ml-2 text-xs font-medium text-tinta-3">· {b.ferramenta}</span>}
                      </h3>
                      <div className="mt-2 space-y-2 text-sm leading-relaxed text-tinta-2">
                        {b.descricao.map((p) => <p key={p}>{p}</p>)}
                      </div>
                      {b.recursos && (
                        <div className="mt-4 grid gap-2 sm:grid-cols-2">
                          {b.recursos.map((r) => <CartaoRecurso key={r.nome} r={r} />)}
                        </div>
                      )}
                    </div>
                  </ItemCascata>
                ))}
              </Cascata>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Revelar className="rounded-2xl border border-destaque/20 bg-destaque/5 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><ClipboardList className="h-4 w-4 text-destaque" /> O que fica registrado</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-tinta-2">
                    {e.registro.map((r) => <li key={r} className="flex gap-2"><Inbox className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destaque" />{r}</li>)}
                  </ul>
                </Revelar>
                <Revelar atraso={0.08} className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-tinta"><Trophy className="h-4 w-4 text-amber-700 dark:text-amber-300" /> Reconhecimento do encontro</h3>
                  <p className="mt-2 text-sm leading-relaxed text-tinta-2">{e.recompensa}</p>
                </Revelar>
              </div>
            </div>
          </section>
        ))}

        <section id="respostas" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Revelar className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-destaque">Respostas dos alunos</span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-tinta">Onde você recebe o que a turma produz</h2>
              <p className="mt-3 text-sm leading-relaxed text-tinta-2">{PLANO.coleta}</p>
            </Revelar>
            <Cascata className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LINKS_PROFESSOR.map((l) => (
                <ItemCascata key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-linha bg-painel px-4 py-3 text-sm font-semibold text-tinta transition-colors hover:border-linha-forte hover:text-tinta">
                    {l.nome}
                    <ExternalLink className="h-4 w-4 shrink-0 text-destaque" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </ItemCascata>
              ))}
            </Cascata>
            <p className="mt-6 text-xs text-tinta-3">
              Links de edição e apresentação só abrem com a sua conta logada. Os alunos nunca precisam deles: entram pelo código na tela (Menti e Kahoot) ou pelo QR code da página da turma (Padlet).
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
