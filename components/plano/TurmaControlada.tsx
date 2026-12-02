'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, KeyRound, Lock, Megaphone, Radio, RefreshCw } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QRCode from '@/components/plano/QRCode';
import { ClassificadorRisco, MapaEmbeddings, PipelineAnimado } from '@/components/plano/Atividades';
import { Revelar } from '@/components/movimento/Revelar';
import { CurvasDeNivel, Etiqueta, Palavras } from '@/components/rio/Rio';
import { IndicadorSecoes } from '@/components/movimento/Navegacao';
import { ENCONTROS, type Recurso } from '@/data/planoModulo1';
import {
  buscarEstadoPublico,
  estadoTudoLiberado,
  estadoTudoTravado,
  normalizarEstado,
  obterGistIdAtivo,
  SECOES_CONTROLE_M1,
  secaoVisivel,
  STORAGE_KEYS,
  type EstadoTurmaM1,
} from '@/lib/controleTurma';

const INTERVALO_POLLING_MS = 15_000;

const recursos = ENCONTROS.flatMap((e) => e.blocos.flatMap((b) => b.recursos ?? []));
const porNome = (inicio: string) => recursos.find((r) => r.nome.startsWith(inicio))!;
const porFerramenta = (f: Recurso['ferramenta']) => recursos.filter((r) => r.ferramenta === f);

function Bloco({
  id,
  minutos,
  titulo,
  texto,
  children,
}: {
  id: string;
  minutos: string;
  titulo: string;
  texto?: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28">
      <Revelar>
        <span className="font-mono text-xs font-semibold text-destaque">{minutos}</span>
        <h3 id={`${id}-titulo`} className="mt-1 text-xl sm:text-2xl font-bold text-tinta">
          {titulo}
        </h3>
        {texto && <p className="mt-2 max-w-3xl text-sm sm:text-[15px] leading-relaxed text-tinta-2">{texto}</p>}
      </Revelar>
      {children && (
        <Revelar atraso={0.08} className="mt-5">
          {children}
        </Revelar>
      )}
    </section>
  );
}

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

function CodigoNaTela({ ferramenta, site }: { ferramenta: string; site: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-linha bg-painel p-5">
      <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
      <p className="text-sm sm:text-[15px] leading-relaxed text-tinta-2">
        Abra{' '}
        <a
          href={`https://${site}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-destaque underline underline-offset-2"
        >
          {site}
        </a>{' '}
        no celular e digite o código que o professor mostra na tela do {ferramenta}.
      </p>
    </div>
  );
}

function GuiaTldraw() {
  const passos = [
    ['Selecionar', 'clique ou toque nos elementos para movimentá-los.'],
    ['Formas', 'desenhe retângulos para representar cada uma das 5 etapas.'],
    ['Texto', 'escreva o nome da etapa e o exemplo de Breves dentro da forma.'],
    ['Setas', 'conecte os retângulos na ordem do caminho da resposta.'],
  ];
  return (
    <div className="rounded-2xl border border-linha bg-painel p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
        Como usar o tldraw (sem login)
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {passos.map(([t, d]) => (
          <li key={t} className="text-sm text-tinta-2">
            <strong className="text-tinta">{t}:</strong> {d}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs sm:text-sm text-tinta-3">
        Para entregar: Menu ☰ → Exportar → PNG (ou um print da tela) e poste a imagem no Padlet.
      </p>
    </div>
  );
}

function Cabecalho({ id, numero, titulo }: { id: string; numero: number; titulo: string }) {
  return (
    <Revelar>
      <span id={id} className="scroll-mt-28 text-xs font-semibold uppercase tracking-wider text-destaque">
        Encontro {numero}
      </span>
      <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-tinta">{titulo}</h2>
    </Revelar>
  );
}

function AguardandoProxima({
  onAtualizar,
  atualizando,
}: {
  onAtualizar: () => void;
  atualizando: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-linha-forte bg-cartao/70 p-5">
      <div className="flex items-start gap-3">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
        <div>
          <p className="text-sm font-bold text-tinta">Próxima atividade aguardando o professor</p>
          <p className="mt-0.5 text-xs sm:text-sm text-tinta-2">
            Assim que o professor liberar a próxima etapa, ela aparece aqui automaticamente.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onAtualizar}
        disabled={atualizando}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha-forte bg-fundo px-4 text-xs font-bold text-tinta hover:bg-cartao-2 disabled:opacity-50"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${atualizando ? 'animate-spin' : ''}`} />
        Verificar agora
      </button>
    </div>
  );
}

export default function TurmaControlada() {
  const padletE1 = porNome('Padlet "Tipos de IA');
  const padletE23 = { ...porNome('Padlet — coluna "E2'), nome: 'Padlet: Murais E2 e E3' };
  const openaiTok = porNome('OpenAI Tokenizer (recomendado)');
  const tikTok = porNome('Tiktokenizer');
  const tldraw = porFerramenta('tldraw')[0];
  const ias = porFerramenta('IA');
  const [e1, e2, e3] = ENCONTROS;

  const [gistId, setGistId] = useState<string>('');
  const [inicializado, setInicializado] = useState(false);
  const [estado, setEstado] = useState<EstadoTurmaM1>(() => estadoTudoTravado());
  const [atualizando, setAtualizando] = useState(false);
  const [ultimaVerificacao, setUltimaVerificacao] = useState<string>('');

  const sincronizar = useCallback(async (id: string) => {
    if (!id) return;
    setAtualizando(true);
    try {
      const novo = await buscarEstadoPublico(id);
      setEstado(novo);
      window.localStorage.setItem(STORAGE_KEYS.cacheEstado, JSON.stringify(novo));
      setUltimaVerificacao(
        new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      );
    } catch {
      // Mantém o último estado conhecido se a internet oscilar
    } finally {
      setAtualizando(false);
      setInicializado(true);
    }
  }, []);

  useEffect(() => {
    const idAtivo = obterGistIdAtivo();
    setGistId(idAtivo);

    if (!idAtivo) {
      // Sem Gist configurado: exibe todo o conteúdo normalmente
      setEstado(estadoTudoLiberado());
      setInicializado(true);
      return;
    }

    // Carrega cache local imediatamente (se existir) enquanto busca o estado atualizado
    try {
      const rawCache = window.localStorage.getItem(STORAGE_KEYS.cacheEstado);
      if (rawCache) {
        setEstado(normalizarEstado(JSON.parse(rawCache)));
      }
    } catch {
      // Ignora cache inválido
    }

    void sincronizar(idAtivo);

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void sincronizar(idAtivo);
      }
    }, INTERVALO_POLLING_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void sincronizar(idAtivo);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [sincronizar]);

  const v = useCallback(
    (encontro: 1 | 2 | 3, secaoId: string) => secaoVisivel(estado, encontro, secaoId),
    [estado],
  );

  const encontrosVisiveis = useMemo(
    () => ENCONTROS.filter((e) => estado.encontros[e.numero as 1 | 2 | 3]),
    [estado],
  );

  const secoesNavegacao = useMemo(() => {
    const lista: { id: string; rotulo: string }[] = [];
    for (const num of [1, 2, 3] as const) {
      if (!estado.encontros[num]) continue;
      lista.push({ id: `encontro-${num}`, rotulo: `Encontro ${num}` });
      for (const s of SECOES_CONTROLE_M1) {
        if (s.encontro === num && estado.secoes[s.id]) {
          lista.push({ id: s.id, rotulo: s.rotuloCurto });
        }
      }
    }
    return lista;
  }, [estado]);

  const temPendenteNoEncontro = useCallback(
    (num: 1 | 2 | 3) => SECOES_CONTROLE_M1.some((s) => s.encontro === num && !estado.secoes[s.id]),
    [estado],
  );

  const algumaSecaoVisivel = useMemo(
    () => SECOES_CONTROLE_M1.some((s) => secaoVisivel(estado, s.encontro, s.id)),
    [estado],
  );

  return (
    <div className="min-h-screen flex flex-col bg-fundo text-tinta">
      <Navbar />
      {secoesNavegacao.length > 0 && <IndicadorSecoes secoes={secoesNavegacao} />}

      <main id="conteudo-principal" className="flex-1">
        <section className="relative overflow-hidden pt-28 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 border-b border-linha-suave">
          <CurvasDeNivel className="absolute inset-0 h-full w-full text-linha-forte/60" />
          <Revelar className="relative max-w-4xl mx-auto text-center">
            <nav
              aria-label="Trilha"
              className="mb-5 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-tinta-3"
            >
              <Link href="/" className="hover:text-tinta">
                início
              </Link>
              <span aria-hidden>/</span>
              <Link href="/#modulos" className="hover:text-tinta">
                módulos
              </Link>
              <span aria-hidden>/</span>
              <Link href="/modulo/1" className="hover:text-tinta">
                módulo 1
              </Link>
              <span aria-hidden>/</span>
              <span aria-current="page" className="text-tinta">
                atividades da turma
              </span>
            </nav>
            <Etiqueta numero="M1">Como a inteligência artificial pensa?</Etiqueta>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02] tracking-tight text-tinta">
              <Palavras texto="Atividades da turma" />
            </h1>
            <p className="mt-4 text-base text-tinta-2">
              Tudo o que vamos usar nos três encontros em Breves, direto no celular. Siga o professor e role até a
              atividade da vez. Suas respostas vão para o Padlet, o Mentimeter e o Kahoot — este site não guarda nada.
            </p>

            {encontrosVisiveis.length > 0 && (
              <nav aria-label="Encontros" className="mt-6 flex flex-wrap justify-center gap-3">
                {encontrosVisiveis.map((e) => (
                  <a
                    key={e.id}
                    href={`#${e.id}`}
                    className="min-h-11 inline-flex items-center rounded-full border border-linha-forte bg-cartao px-5 text-sm font-bold text-tinta hover:bg-cartao-2"
                  >
                    Encontro {e.numero}
                  </a>
                ))}
              </nav>
            )}

            {gistId && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-linha bg-cartao px-3.5 py-1.5 text-xs font-medium text-tinta-2">
                  <Radio className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Ritmo controlado pelo professor
                  {ultimaVerificacao ? ` · ${ultimaVerificacao}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => void sincronizar(gistId)}
                  disabled={atualizando}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-linha-forte bg-fundo px-3.5 text-xs font-bold text-tinta hover:bg-cartao disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${atualizando ? 'animate-spin' : ''}`} />
                  Verificar novidades
                </button>
              </div>
            )}
          </Revelar>
        </section>

        {/* Aviso ao vivo do professor (opcional) */}
        {estado.mensagem && (
          <div className="border-b border-destaque/30 bg-destaque/10 px-4 py-4 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-4xl items-start gap-3">
              <Megaphone className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
              <p className="text-sm sm:text-base font-semibold text-tinta">{estado.mensagem}</p>
            </div>
          </div>
        )}

        {/* Estado inicial de carregamento ou espera antes da primeira liberação */}
        {!inicializado ? (
          <div className="px-4 py-20 text-center sm:px-6 lg:px-8">
            <div className="mx-auto max-w-md rounded-2xl border border-linha bg-cartao p-8">
              <RefreshCw className="mx-auto h-7 w-7 animate-spin text-destaque" />
              <p className="mt-4 text-base font-bold text-tinta">Sincronizando com a sala…</p>
              <p className="mt-1 text-sm text-tinta-2">Verificando quais atividades o professor já liberou.</p>
            </div>
          </div>
        ) : !algumaSecaoVisivel ? (
          <div className="px-4 py-20 text-center sm:px-6 lg:px-8">
            <div className="mx-auto max-w-lg rounded-3xl border border-linha bg-cartao p-8 sm:p-10">
              <Clock className="mx-auto h-9 w-9 text-destaque" />
              <h2 className="mt-4 text-2xl font-bold text-tinta">A aula já vai começar!</h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-tinta-2">
                Deixe esta página aberta no celular. Conforme avançarmos no encontro, o professor libera cada atividade
                e ela aparece aqui automaticamente.
              </p>
              {gistId && (
                <button
                  type="button"
                  onClick={() => void sincronizar(gistId)}
                  disabled={atualizando}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-tucupi px-6 text-sm font-bold text-sobre-destaque hover:bg-tucupi-claro disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${atualizando ? 'animate-spin' : ''}`} />
                  Verificar agora
                </button>
              )}
            </div>
          </div>
        ) : null}

        {/* Encontro 1 */}
        {inicializado && estado.encontros[1] && (
          <div className="px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-4xl mx-auto space-y-16">
              <Cabecalho id="encontro-1" numero={1} titulo={e1.titulo} />
              {v(1, 'abertura-1') && (
                <Bloco id="abertura-1" minutos="0–10 min" titulo="Qual app de IA você usou nas últimas 24h?">
                  <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
                </Bloco>
              )}
              {v(1, 'tipos-ia') && (
                <Bloco
                  id="tipos-ia"
                  minutos="10–35 min"
                  titulo="Os diferentes tipos de IA"
                  texto="Em grupo, poste no Padlet 2 apps de IA que você usa no dia a dia, na coluna certa."
                >
                  <Abrir itens={[padletE1]} />
                </Bloco>
              )}
              {v(1, 'tokens') && (
                <Bloco
                  id="tokens"
                  minutos="35–70 min"
                  titulo="Oficina dos tokens"
                  texto="Em dupla, abra o OpenAI Tokenizer (não precisa de login) e teste 3 palavras da nossa realidade no Marajó — churamba, igarapé e Breves (ou Marajó) — e 3 comuns — computador, felicidade e inteligência. Poste a ficha na coluna “Ficha · Oficina dos tokens” do Padlet."
                >
                  <Abrir itens={[openaiTok, tikTok, { ...padletE1, nome: 'Padlet: postar a ficha' }]} />
                </Bloco>
              )}
              {v(1, 'desafio-marajo') && (
                <Bloco
                  id="desafio-marajo"
                  minutos="80–110 min"
                  titulo="Desafio · Frases do Marajó em tokens"
                  texto="Em dupla, crie uma frase curta e engraçada com palavras da nossa região (como churamba, rabeta, estiva, Breves), veja quantos tokens ela consome no OpenAI Tokenizer e depois troque 2 palavras regionais por termos comuns para comparar. Poste o antes e depois na coluna “Desafio · Frases do Marajó em tokens”."
                >
                  <div className="space-y-4">
                    <p className="rounded-xl border border-destaque/25 bg-destaque/10 p-4 text-sm text-tinta">
                      Exemplo:{' '}
                      <strong className="text-tinta">
                        “Derramei a churamba do açaí na estiva do porto de Breves antes da rabeta sair.”
                      </strong>
                    </p>
                    <Abrir itens={[openaiTok, { ...padletE1, nome: 'Padlet: postar o desafio' }]} />
                  </div>
                </Bloco>
              )}
              {v(1, 'quiz-1') && (
                <Bloco id="quiz-1" minutos="110–135 min" titulo="Quiz do Encontro 1">
                  <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
                </Bloco>
              )}
              {gistId && temPendenteNoEncontro(1) && (
                <AguardandoProxima onAtualizar={() => void sincronizar(gistId)} atualizando={atualizando} />
              )}
            </div>
          </div>
        )}

        {/* Encontro 2 */}
        {inicializado && estado.encontros[2] && (
          <div className="px-4 sm:px-6 lg:px-8 py-14 bg-painel border-t border-linha-suave">
            <div className="max-w-4xl mx-auto space-y-16">
              <Cabecalho id="encontro-2" numero={2} titulo={e2.titulo} />
              {v(2, 'retomada-2') && (
                <Bloco id="retomada-2" minutos="0–10 min" titulo="Em uma palavra: o que é um token?">
                  <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
                </Bloco>
              )}
              {v(2, 'embeddings') && (
                <Bloco
                  id="embeddings"
                  minutos="10–40 min"
                  titulo="Embeddings: o mapa das palavras do Marajó"
                  texto="Em grupo, junte as 12 palavras que têm a ver umas com as outras — antes de qualquer explicação técnica. Depois o professor revela como a IA organiza esse mapa."
                >
                  <MapaEmbeddings />
                </Bloco>
              )}
              {v(2, 'probabilidade-2') && (
                <Bloco
                  id="probabilidade-2"
                  minutos="40–55 min"
                  titulo="A próxima palavra mais provável"
                  texto="Participe da votação no Mentimeter para ver quando a IA acerta fácil e quando erra termos locais."
                >
                  <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
                </Bloco>
              )}
              {v(2, 'pipeline') && (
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
                      Pergunta para o diagrama da dupla:{' '}
                      <strong className="text-tinta">
                        “Explique por que o açaí é importante para a economia de Breves.”
                      </strong>
                    </p>
                    <Abrir itens={[tldraw, { ...padletE23, nome: 'Padlet: postar o diagrama (E2)' }]} />
                  </div>
                </Bloco>
              )}
              {v(2, 'quiz-2') && (
                <Bloco id="quiz-2" minutos="105–130 min" titulo="Quiz do Encontro 2">
                  <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
                </Bloco>
              )}
              {gistId && temPendenteNoEncontro(2) && (
                <AguardandoProxima onAtualizar={() => void sincronizar(gistId)} atualizando={atualizando} />
              )}
            </div>
          </div>
        )}

        {/* Encontro 3 */}
        {inicializado && estado.encontros[3] && (
          <div className="px-4 sm:px-6 lg:px-8 py-14 border-t border-linha-suave">
            <div className="max-w-4xl mx-auto space-y-16">
              <Cabecalho id="encontro-3" numero={3} titulo={e3.titulo} />
              {v(3, 'retomada-3') && (
                <Bloco id="retomada-3" minutos="0–10 min" titulo="Retomada: o caminho da IA">
                  <CodigoNaTela ferramenta="Mentimeter" site="menti.com" />
                </Bloco>
              )}
              {v(3, 'alucinacoes') && (
                <Bloco
                  id="alucinacoes"
                  minutos="10–40 min"
                  titulo="Caça às alucinações em Breves"
                  texto="Em dupla (basta 1 celular logado por dupla), teste na IA uma pergunta arriscada sobre Breves ou o Marajó, a versão segura e uma pergunta hiperlocal própria (como o que é churamba ou o horário da balsa). Confira com uma busca rápida e poste a ficha no Padlet, na coluna “E3 · Ficha: caça às alucinações”."
                >
                  <Abrir itens={[...ias, { ...padletE23, nome: 'Padlet: postar a ficha (E3)' }]} />
                </Bloco>
              )}
              {v(3, 'arriscado-seguro') && (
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
              )}
              {v(3, 'nao-pensa') && (
                <Bloco id="nao-pensa" minutos="65–80 min" titulo="A IA não pensa como gente">
                  <blockquote className="rounded-2xl border border-destaque/30 bg-destaque/5 p-6 text-lg font-semibold leading-relaxed text-tinta sm:text-xl">
                    “A IA não é mais inteligente que você. Ela é mais rápida. A inteligência crítica continua sendo sua.”
                  </blockquote>
                </Bloco>
              )}
              {v(3, 'crie-seu-caso') && (
                <Bloco
                  id="crie-seu-caso"
                  minutos="95–120 min"
                  titulo="Crie seu próprio caso"
                  texto="Sua dupla posta no Padlet (coluna “E3 · Crie seu caso”) uma situação nova de uso da IA em Breves, sem revelar a resposta. Depois comenta o caso de outra dupla: certo ou errado, e qual regra de ouro se aplica."
                >
                  <Abrir itens={[{ ...padletE23, nome: 'Padlet: Crie seu caso (E3)' }]} />
                </Bloco>
              )}
              {v(3, 'quiz-final') && (
                <Bloco id="quiz-final" minutos="120–140 min" titulo="Quiz final do Módulo 1">
                  <CodigoNaTela ferramenta="Kahoot" site="kahoot.it" />
                </Bloco>
              )}
              {gistId && temPendenteNoEncontro(3) && (
                <AguardandoProxima onAtualizar={() => void sincronizar(gistId)} atualizando={atualizando} />
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
