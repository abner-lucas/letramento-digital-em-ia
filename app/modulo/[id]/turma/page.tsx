import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, KeyRound } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QRCode from '@/components/plano/QRCode';
import { ClassificadorRisco, MapaEmbeddings, PipelineAnimado } from '@/components/plano/Atividades';
import { Revelar } from '@/components/movimento/Revelar';
import { CurvasDeNivel, Etiqueta, Palavras } from '@/components/rio/Rio';
import { IndicadorSecoes } from '@/components/movimento/Navegacao';
import { ENCONTROS, ENCONTROS_VISIVEIS, encontroLiberado, type Recurso } from '@/data/planoModulo1';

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
    title: 'Módulo 1 — Atividades da turma',
    description: 'Atividades no celular dos três encontros do Módulo 1 (Breves / Marajó): tipos de IA, tokens, embeddings, caminho da resposta no tldraw, alucinações e regras de ouro.',
  };
}

const recursos = ENCONTROS.flatMap((e) => e.blocos.flatMap((b) => b.recursos ?? []));
const porNome = (inicio: string) => recursos.find((r) => r.nome.startsWith(inicio))!;
const porFerramenta = (f: Recurso['ferramenta']) => recursos.filter((r) => r.ferramenta === f);

function Bloco({ id, minutos, titulo, texto, children }: { id: string; minutos: string; titulo: string; texto?: string; children?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28">
      <Revelar>
        <span className="font-mono text-xs font-semibold text-destaque">{minutos}</span>
        <h3 id={`${id}-titulo`} className="mt-1 text-xl sm:text-2xl font-bold text-tinta">{titulo}</h3>
        {texto && <p className="mt-2 max-w-3xl text-sm sm:text-[15px] leading-relaxed text-tinta-2">{texto}</p>}
      </Revelar>
      {children && <Revelar atraso={0.08} className="mt-5">{children}</Revelar>}
    </section>
  );
}

/** Links que o aluno abre no celular (QR + botão). Nada é respondido no site. */
function Abrir({ itens }: { itens: Recurso[] }) {
  return (
    <div className="flex flex-wrap items-start gap-6 rounded-2xl border border-linha bg-painel p-5">
      {itens.map((r) => (
        <div key={r.nome + r.url} className="flex flex-col items-center gap-3">
          <QRCode url={r.url!} rotulo={r.nome} />
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-tucupi px-5 text-sm font-bold text-sobre-destaque transition-all hover:bg-tucupi-claro active:scale-[0.98]"
          >
            Abrir <ExternalLink className="h-3.5 w-3.5" />
            <span className="sr-only"> {r.nome} (abre em nova aba)</span>
          </a>
        </div>
      ))}
    </div>
  );
}

/** Instrução para ferramentas que o professor projeta (Menti, Kahoot): o aluno entra com o código da tela. */
function CodigoNaTela({ ferramenta, site }: { ferramenta: string; site: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-linha bg-painel p-5">
      <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
      <p className="text-sm sm:text-[15px] leading-relaxed text-tinta-2">
        Abra <a href={`https://${site}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-destaque underline underline-offset-2">{site}</a> no celular e digite o código que o professor mostra na tela do {ferramenta}.
      </p>
    </div>
  );
}

/** Como usar o tldraw: as 4 ações que a atividade do Encontro 2 pede. */
function GuiaTldraw() {
  const passos = [
    ['Selecionar', 'clique ou toque nos elementos para movimentá-los.'],
    ['Formas', 'desenhe retângulos para representar cada uma das 5 etapas.'],
    ['Texto', 'escreva o nome da etapa e o exemplo de Breves dentro da forma.'],
    ['Setas', 'conecte os retângulos na ordem do caminho da resposta.'],
  ];
  return (
    <div className="rounded-2xl border border-linha bg-painel p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">Como usar o tldraw (sem login)</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {passos.map(([t, d]) => (
          <li key={t} className="text-sm text-tinta-2"><strong className="text-tinta">{t}:</strong> {d}</li>
        ))}
      </ul>
      <p className="mt-3 text-xs sm:text-sm text-tinta-3">Para entregar: Menu ☰ → Exportar → PNG (ou um print da tela) e poste a imagem no Padlet.</p>
    </div>
  );
}

function Cabecalho({ id, numero, titulo }: { id: string; numero: number; titulo: string }) {
  return (
    <Revelar>
      <span id={id} className="scroll-mt-28 text-xs font-semibold uppercase tracking-wider text-destaque">Encontro {numero}</span>
      <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-tinta">{titulo}</h2>
    </Revelar>
  );
}

const SECOES_TODAS = [
  { id: 'encontro-1', rotulo: 'Encontro 1', encontro: 1 },
  { id: 'tipos-ia', rotulo: 'Tipos de IA', encontro: 1 },
  { id: 'tokens', rotulo: 'Tokens', encontro: 1 },
  { id: 'desafio-marajo', rotulo: 'Frases do Marajó', encontro: 1 },
  { id: 'encontro-2', rotulo: 'Encontro 2', encontro: 2 },
  { id: 'embeddings', rotulo: 'Embeddings', encontro: 2 },
  { id: 'pipeline', rotulo: 'Caminho + tldraw', encontro: 2 },
  { id: 'encontro-3', rotulo: 'Encontro 3', encontro: 3 },
  { id: 'alucinacoes', rotulo: 'Alucinações', encontro: 3 },
  { id: 'arriscado-seguro', rotulo: 'Arriscado x seguro', encontro: 3 },
  { id: 'crie-seu-caso', rotulo: 'Crie seu caso', encontro: 3 },
];
const SECOES = SECOES_TODAS.filter((s) => encontroLiberado(s.encontro)).map(({ id, rotulo }) => ({ id, rotulo }));

export default async function TurmaModuloPage({ params }: Props) {
  const { id } = await params;
  if (id !== '1') {
    notFound();
  }

  const padletE1 = porNome('Padlet "Tipos de IA');
  const padletE23 = { ...porNome('Padlet — coluna "E2'), nome: 'Padlet: Murais E2 e E3' };
  const openaiTok = porNome('OpenAI Tokenizer (recomendado)');
  const tikTok = porNome('Tiktokenizer');
  const tldraw = porFerramenta('tldraw')[0];
  const ias = porFerramenta('IA');
  const [e1, e2, e3] = ENCONTROS;

  return (
    <div className="min-h-screen flex flex-col bg-fundo text-tinta">
      <Navbar />
      <IndicadorSecoes secoes={SECOES} />

      <main id="conteudo-principal" className="flex-1">
        <section className="relative overflow-hidden pt-28 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 border-b border-linha-suave">
          <CurvasDeNivel className="absolute inset-0 h-full w-full text-linha-forte/60" />
          <Revelar className="relative max-w-4xl mx-auto text-center">
            <nav aria-label="Trilha" className="mb-5 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-tinta-3">
              <Link href="/" className="hover:text-tinta">início</Link>
              <span aria-hidden>/</span>
              <Link href="/#modulos" className="hover:text-tinta">módulos</Link>
              <span aria-hidden>/</span>
              <Link href="/modulo/1" className="hover:text-tinta">módulo 1</Link>
              <span aria-hidden>/</span>
              <span aria-current="page" className="text-tinta">atividades da turma</span>
            </nav>
            <Etiqueta numero="M1">Como a inteligência artificial pensa?</Etiqueta>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02] tracking-tight text-tinta">
              <Palavras texto="Atividades da turma" />
            </h1>
            <p className="mt-4 text-base text-tinta-2">
              Tudo o que vamos usar nos três encontros em Breves, direto no celular. Siga o professor e role até a atividade da vez. Suas respostas vão para o
              Padlet, o Mentimeter e o Kahoot — este site não guarda nada.
            </p>
            <nav aria-label="Encontros" className="mt-6 flex flex-wrap justify-center gap-3">
              {ENCONTROS_VISIVEIS.map((e) => (
                <a key={e.id} href={`#${e.id}`} className="min-h-11 inline-flex items-center rounded-full border border-linha-forte bg-cartao px-5 text-sm font-bold text-tinta hover:bg-cartao-2">
                  Encontro {e.numero}
                </a>
              ))}
            </nav>
          </Revelar>
        </section>

        {/* Encontro 1 */}
        <div className="px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-4xl mx-auto space-y-16">
            <Cabecalho id="encontro-1" numero={1} titulo={e1.titulo} />
            <Bloco id="abertura-1" minutos="0–10 min" titulo="Qual app de IA você usou nas últimas 24h?">
              <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
            </Bloco>
            <Bloco id="tipos-ia" minutos="10–35 min" titulo="Os diferentes tipos de IA" texto="Em grupo, poste no Padlet 2 apps de IA que você usa no dia a dia, na coluna certa.">
              <Abrir itens={[padletE1]} />
            </Bloco>
            <Bloco
              id="tokens"
              minutos="35–70 min"
              titulo="Oficina dos tokens"
              texto="Em dupla, abra o OpenAI Tokenizer (não precisa de login) e teste 3 palavras da nossa realidade no Marajó — churamba, igarapé e Breves (ou Marajó) — e 3 comuns — computador, felicidade e inteligência. Poste a ficha na coluna “Ficha · Oficina dos tokens” do Padlet."
            >
              <Abrir itens={[openaiTok, tikTok, { ...padletE1, nome: 'Padlet: postar a ficha' }]} />
            </Bloco>
            <Bloco
              id="desafio-marajo"
              minutos="80–110 min"
              titulo="Desafio · Frases do Marajó em tokens"
              texto="Em dupla, crie uma frase curta e engraçada com palavras da nossa região (como churamba, rabeta, estiva, Breves), veja quantos tokens ela consome no OpenAI Tokenizer e depois troque 2 palavras regionais por termos comuns para comparar. Poste o antes e depois na coluna “Desafio · Frases do Marajó em tokens”."
            >
              <div className="space-y-4">
                <p className="rounded-xl border border-destaque/25 bg-destaque/10 p-4 text-sm text-tinta">
                  Exemplo: <strong className="text-tinta">“Derramei a churamba do açaí na estiva do porto de Breves antes da rabeta sair.”</strong>
                </p>
                <Abrir itens={[openaiTok, { ...padletE1, nome: 'Padlet: postar o desafio' }]} />
              </div>
            </Bloco>
            <Bloco id="quiz-1" minutos="110–135 min" titulo="Quiz do Encontro 1">
              <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
            </Bloco>
          </div>
        </div>

        {/* Encontro 2 */}
        {encontroLiberado(2) && (
        <div className="px-4 sm:px-6 lg:px-8 py-14 bg-painel border-t border-linha-suave">
          <div className="max-w-4xl mx-auto space-y-16">
            <Cabecalho id="encontro-2" numero={2} titulo={e2.titulo} />
            <Bloco id="retomada-2" minutos="0–10 min" titulo="Em uma palavra: o que é um token?">
              <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
            </Bloco>
            <Bloco id="embeddings" minutos="10–40 min" titulo="Embeddings: o mapa das palavras do Marajó" texto="Em grupo, junte as 12 palavras que têm a ver umas com as outras — antes de qualquer explicação técnica. Depois o professor revela como a IA organiza esse mapa.">
              <MapaEmbeddings />
            </Bloco>
            <Bloco id="probabilidade-2" minutos="40–55 min" titulo="A próxima palavra mais provável" texto="Participe da votação no Mentimeter para ver quando a IA acerta fácil e quando erra termos locais.">
              <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
            </Bloco>
            <Bloco
              id="pipeline"
              minutos="65–105 min"
              titulo="O caminho completo + diagrama no tldraw"
              texto="Acompanhe os 5 passos com a frase sobre a churamba em Breves. Depois, em dupla, abra o tldraw, desenhe o diagrama das 5 etapas com retângulos e setas para a pergunta abaixo e poste a imagem na coluna “E2 · O caminho da resposta (tldraw)” do Padlet."
            >
              <div className="space-y-4">
                <PipelineAnimado />
                <GuiaTldraw />
                <p className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 text-sm text-tinta">
                  Pergunta para o diagrama da dupla: <strong className="text-tinta">“Explique por que o açaí é importante para a economia de Breves.”</strong>
                </p>
                <Abrir itens={[tldraw, { ...padletE23, nome: 'Padlet: postar o diagrama (E2)' }]} />
              </div>
            </Bloco>
            <Bloco id="quiz-2" minutos="105–130 min" titulo="Quiz do Encontro 2">
              <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
            </Bloco>
          </div>
        </div>
        )}

        {/* Encontro 3 */}
        {encontroLiberado(3) && (
        <div className="px-4 sm:px-6 lg:px-8 py-14 border-t border-linha-suave">
          <div className="max-w-4xl mx-auto space-y-16">
            <Cabecalho id="encontro-3" numero={3} titulo={e3.titulo} />
            <Bloco id="retomada-3" minutos="0–10 min" titulo="Retomada: o caminho da IA">
              <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
            </Bloco>
            <Bloco
              id="alucinacoes"
              minutos="10–40 min"
              titulo="Caça às alucinações em Breves"
              texto="Em dupla (basta 1 celular logado por dupla), teste na IA uma pergunta arriscada sobre Breves ou o Marajó, a versão segura e uma pergunta hiperlocal própria (como o que é churamba ou o horário da balsa). Confira com uma busca rápida e poste a ficha no Padlet, na coluna “E3 · Ficha: caça às alucinações”."
            >
              <Abrir itens={[...ias, { ...padletE23, nome: 'Padlet: postar a ficha (E3)' }]} />
            </Bloco>
            <Bloco
              id="arriscado-seguro"
              minutos="40–55 min"
              titulo="Quando desconfiar mais: arriscado × seguro"
              texto="Treine aqui com exemplos de Breves e depois poste 1 exemplo novo em cada coluna do Padlet (“E3 · Pergunta arriscada” e “E3 · Pergunta segura”)."
            >
              <div className="space-y-4">
                <ClassificadorRisco />
                <Abrir itens={[padletE23]} />
              </div>
            </Bloco>
            <Bloco id="nao-pensa" minutos="65–80 min" titulo="A IA não pensa como gente">
              <blockquote className="rounded-2xl border border-destaque/30 bg-destaque/5 p-6 text-lg font-semibold leading-relaxed text-tinta sm:text-xl">
                “A IA não é mais inteligente que você. Ela é mais rápida. A inteligência crítica continua sendo sua.”
              </blockquote>
            </Bloco>
            <Bloco
              id="crie-seu-caso"
              minutos="95–120 min"
              titulo="Crie seu próprio caso"
              texto="Sua dupla posta no Padlet (coluna “E3 · Crie seu caso”) uma situação nova de uso da IA em Breves, sem revelar a resposta. Depois comenta o caso de outra dupla: certo ou errado, e qual regra de ouro se aplica."
            >
              <Abrir itens={[{ ...padletE23, nome: 'Padlet: Crie seu caso (E3)' }]} />
            </Bloco>
            <Bloco id="quiz-final" minutos="120–140 min" titulo="Quiz final do Módulo 1">
              <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
            </Bloco>
          </div>
        </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
