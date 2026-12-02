'use client';

import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Check, ChevronDown, ExternalLink, Lock, LogOut, Megaphone, RefreshCw, Undo2, Unlock } from 'lucide-react';
import {
  buscarEstadoAutenticado,
  ENCONTROS_META,
  estadoTudoLiberado,
  estadoTudoTravado,
  GIST_CONFIG,
  proximaSecaoTravada,
  salvarEstadoNoGist,
  SECOES_CONTROLE_M1,
  secaoVisivel,
  STORAGE_KEYS,
  type EstadoTurmaM1,
  type SecaoControle,
} from '@/lib/controleTurma';

// Página do GitHub já com a permissão "gist" marcada e um nome preenchido.
const GITHUB_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=Controle+da+aula+-+Letramento+IA';

const AVISOS_PRONTOS = ['Olhem para o telão 👀', 'Intervalo de 10 minutos', 'Entrem no Kahoot: kahoot.it', 'Entrem no Menti: menti.com'];

const hora = (iso?: string) =>
  iso && !Number.isNaN(new Date(iso).getTime())
    ? new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    : '';

/** Última atividade liberada, na ordem da aula. */
function ultimaLiberada(estado: EstadoTurmaM1): SecaoControle | null {
  const abertas = SECOES_CONTROLE_M1.filter((s) => secaoVisivel(estado, s.encontro, s.id));
  return abertas[abertas.length - 1] ?? null;
}

/** Liga ou desliga uma atividade, mantendo o encontro dela coerente. */
function comSecao(estado: EstadoTurmaM1, s: SecaoControle, aberta: boolean): EstadoTurmaM1 {
  const secoes = { ...estado.secoes, [s.id]: aberta };
  const encontroTemAberta = SECOES_CONTROLE_M1.some((x) => x.encontro === s.encontro && secoes[x.id]);
  return { ...estado, secoes, encontros: { ...estado.encontros, [s.encontro]: encontroTemAberta } };
}

export default function PainelControleTurma() {
  const [token, setToken] = useState('');
  const [codigo, setCodigo] = useState('');
  const [estado, setEstado] = useState<EstadoTurmaM1 | null>(null);
  const [aviso, setAviso] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [retorno, setRetorno] = useState<string | null>(null);

  const carregar = useCallback(async (tk: string) => {
    setOcupado(true);
    setErro(null);
    try {
      const atual = await buscarEstadoAutenticado(tk, GIST_CONFIG.id);
      setEstado(atual);
      setAviso(atual.mensagem ?? '');
      setToken(tk);
      return true;
    } catch {
      setErro('Não consegui conectar com esse código. Confira se copiou o código inteiro (começa com ghp_) e tente de novo.');
      return false;
    } finally {
      setOcupado(false);
    }
  }, []);

  useEffect(() => {
    const salvo = window.localStorage.getItem(STORAGE_KEYS.token);
    // fora do ciclo do efeito: a conexão salva é carregada logo depois da primeira pintura
    if (salvo) void Promise.resolve().then(() => carregar(salvo));
  }, [carregar]);

  const conectar = async (e: React.FormEvent) => {
    e.preventDefault();
    const tk = codigo.trim();
    if (!tk) return setErro('Cole o código que o GitHub mostrou.');
    if (await carregar(tk)) {
      window.localStorage.setItem(STORAGE_KEYS.token, tk);
      setCodigo('');
    }
  };

  const sair = () => {
    window.localStorage.removeItem(STORAGE_KEYS.token);
    setToken('');
    setEstado(null);
  };

  const salvar = async (proximo: EstadoTurmaM1, mensagem: string) => {
    if (!estado) return;
    const anterior = estado;
    setEstado(proximo); // mostra na hora; volta atrás se o GitHub recusar
    setOcupado(true);
    setErro(null);
    try {
      const salvo = await salvarEstadoNoGist(token, GIST_CONFIG.id, proximo);
      setEstado(salvo);
      setRetorno(`${mensagem} · ${hora(salvo.atualizadoEm)}. Os celulares atualizam em até 15 segundos.`);
    } catch {
      setEstado(anterior);
      setErro('Não foi possível salvar. Verifique a internet e toque de novo.');
    } finally {
      setOcupado(false);
    }
  };

  /* ---------------- 1. Conexão (uma vez por aparelho) ---------------- */
  if (!estado) {
    return (
      <section aria-labelledby="conectar-titulo" className="mx-auto max-w-xl">
        <h1 id="conectar-titulo" className="font-display text-3xl font-extrabold tracking-tight text-tinta sm:text-4xl">
          Controle da aula
        </h1>
        <p className="mt-2 text-tinta-2">
          Daqui você decide o que os alunos veem na página da turma. Para isso, este aparelho precisa ser conectado
          <strong> uma única vez</strong>. Leva cerca de 1 minuto.
        </p>

        {token === '' && ocupado ? (
          <p className="mt-8 flex items-center gap-2 text-tinta-2"><RefreshCw className="h-4 w-4 animate-spin" /> Conectando…</p>
        ) : (
          <ol className="mt-8 space-y-5">
            <li className="rounded-2xl border border-linha bg-cartao p-5">
              <p className="font-display text-lg font-bold text-tinta">1. Abra a página do GitHub</p>
              <p className="mt-1 text-sm text-tinta-2">Entre com a sua conta <strong>{GIST_CONFIG.owner}</strong>, se ele pedir.</p>
              <a
                href={GITHUB_TOKEN_URL}
                // o GitHub exige um nome diferente para cada código: acrescenta data e hora no clique
                onClick={(e) => {
                  const quando = new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
                  e.currentTarget.href = `${GITHUB_TOKEN_URL}+${encodeURIComponent(quando)}`;
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-tinta px-5 text-sm font-bold text-fundo"
              >
                Abrir o GitHub <ExternalLink className="h-4 w-4" />
              </a>
            </li>
            <li className="rounded-2xl border border-linha bg-cartao p-5">
              <p className="font-display text-lg font-bold text-tinta">2. Gere o código</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-tinta-2">
                <li>Em <strong>Expiration</strong>, escolha <strong>90 days</strong>. Quando vencer, é só repetir estes passos.</li>
                <li>Não mexa em mais nada: a opção <strong>gist</strong> já vem marcada.</li>
                <li>Role até o fim e clique no botão verde <strong>Generate token</strong>.</li>
                <li>Copie o código que aparece (começa com <code className="font-mono">ghp_</code>).</li>
              </ul>
            </li>
            <li className="rounded-2xl border border-linha bg-cartao p-5">
              <form onSubmit={conectar}>
                <label htmlFor="codigo" className="font-display text-lg font-bold text-tinta">3. Cole o código aqui</label>
                <input
                  id="codigo"
                  type="password"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  placeholder="ghp_…"
                  autoComplete="off"
                  className="mt-3 w-full rounded-xl border border-linha-forte bg-fundo px-4 py-3 font-mono text-base text-tinta focus:border-destaque focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={ocupado}
                  className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-tucupi px-5 font-bold text-sobre-destaque disabled:opacity-50"
                >
                  {ocupado ? 'Conectando…' : 'Conectar este aparelho'}
                </button>
              </form>
              <p className="mt-3 text-xs text-tinta-3">
                O código fica guardado só neste aparelho. Em computador da escola, toque em <strong>Sair</strong> no fim da aula.
              </p>
            </li>
          </ol>
        )}
        {erro && <Alerta texto={erro} />}
      </section>
    );
  }

  /* ---------------- 2. Controle remoto ---------------- */
  const proxima = proximaSecaoTravada(estado);
  const agora = ultimaLiberada(estado);
  const total = SECOES_CONTROLE_M1.filter((s) => secaoVisivel(estado, s.encontro, s.id)).length;

  return (
    <section aria-labelledby="controle-titulo" className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <h1 id="controle-titulo" className="font-display text-2xl font-extrabold tracking-tight text-tinta sm:text-3xl">
          Controle da aula
        </h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => void carregar(token)} disabled={ocupado} aria-label="Atualizar" className="grid h-10 w-10 place-items-center rounded-full border border-linha bg-cartao text-tinta disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${ocupado ? 'animate-spin' : ''}`} />
          </button>
          <button type="button" onClick={sair} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-linha bg-cartao px-3.5 text-sm font-semibold text-tinta-2">
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      </div>

      {/* O que os alunos veem agora + botão principal */}
      <div className="palco grao mt-5 rounded-3xl bg-fundo p-6 text-tinta sm:p-8" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-tinta-3">Os alunos estão vendo</p>
        <p className="mt-1 font-display text-2xl font-extrabold leading-tight">
          {agora ? `E${agora.encontro} · ${agora.titulo}` : 'Nada ainda: tela de espera'}
        </p>
        <p className="mt-1 text-sm text-tinta-2">{total} de {SECOES_CONTROLE_M1.length} atividades liberadas</p>

        {proxima ? (
          <button
            type="button"
            onClick={() => void salvar(comSecao(estado, proxima, true), `Liberado: ${proxima.rotuloCurto}`)}
            disabled={ocupado}
            className="mt-6 flex min-h-20 w-full flex-col items-center justify-center rounded-2xl bg-tucupi px-5 py-3 text-sobre-destaque transition-transform active:scale-[0.98] disabled:opacity-60"
          >
            <span className="text-sm font-semibold">Liberar a próxima</span>
            <span className="font-display text-xl font-extrabold">E{proxima.encontro} · {proxima.rotuloCurto}</span>
          </button>
        ) : (
          <p className="mt-6 rounded-2xl border border-linha p-4 text-center font-semibold">Todas as atividades já estão liberadas.</p>
        )}
        {agora && (
          <button
            type="button"
            onClick={() => void salvar(comSecao(estado, agora, false), `Travado de novo: ${agora.rotuloCurto}`)}
            disabled={ocupado}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-linha-forte text-sm font-semibold text-tinta-2 disabled:opacity-50"
          >
            <Undo2 className="h-4 w-4" /> Desfazer: travar “{agora.rotuloCurto}”
          </button>
        )}
      </div>

      {retorno && !erro && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-igarape/10 px-4 py-3 text-sm text-tinta">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-igarape" /> {retorno}
        </p>
      )}
      {erro && <Alerta texto={erro} />}

      {/* Lista completa: toque para abrir ou fechar qualquer atividade */}
      <div className="mt-8 space-y-6">
        {ENCONTROS_META.map((enc) => (
          <div key={enc.numero}>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-destaque">Encontro {enc.numero} · {enc.titulo}</h2>
            <ul className="mt-2 divide-y divide-linha-suave rounded-2xl border border-linha bg-cartao">
              {SECOES_CONTROLE_M1.filter((s) => s.encontro === enc.numero).map((s) => {
                const aberta = secaoVisivel(estado, s.encontro, s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={aberta}
                      onClick={() => void salvar(comSecao(estado, s, !aberta), `${aberta ? 'Travado' : 'Liberado'}: ${s.rotuloCurto}`)}
                      disabled={ocupado}
                      className="flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left disabled:opacity-60"
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${aberta ? 'bg-igarape text-white' : 'border border-linha-forte text-tinta-3'}`}>
                        {aberta ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-tinta">{s.rotuloCurto}</span>
                        <span className="block text-xs text-tinta-3">{s.minutos}</span>
                      </span>
                      <span className={`text-sm font-bold ${aberta ? 'text-igarape' : 'text-tinta-3'}`}>{aberta ? 'Liberada' : 'Travada'}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Aviso no topo da tela dos alunos */}
      <div className="mt-8 rounded-2xl border border-linha bg-cartao p-5">
        <label htmlFor="aviso" className="flex items-center gap-2 font-display text-lg font-bold text-tinta">
          <Megaphone className="h-5 w-5 text-destaque" /> Recado na tela dos alunos
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {AVISOS_PRONTOS.map((a) => (
            <button key={a} type="button" onClick={() => setAviso(a)} className="rounded-full border border-linha bg-fundo px-3 py-1.5 text-sm text-tinta-2">
              {a}
            </button>
          ))}
        </div>
        <input
          id="aviso"
          type="text"
          value={aviso}
          maxLength={120}
          onChange={(e) => setAviso(e.target.value)}
          placeholder="Escreva um recado curto"
          className="mt-3 w-full rounded-xl border border-linha-forte bg-fundo px-4 py-3 text-tinta focus:border-destaque focus:outline-none"
        />
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => void salvar({ ...estado, mensagem: aviso.trim() }, 'Recado publicado')} disabled={ocupado || !aviso.trim()} className="min-h-11 flex-1 rounded-full bg-tinta px-4 text-sm font-bold text-fundo disabled:opacity-40">
            Mostrar recado
          </button>
          {estado.mensagem && (
            <button type="button" onClick={() => { setAviso(''); void salvar({ ...estado, mensagem: '' }, 'Recado removido'); }} disabled={ocupado} className="min-h-11 rounded-full border border-linha-forte px-4 text-sm font-semibold text-tinta-2">
              Tirar recado
            </button>
          )}
        </div>
      </div>

      {/* Ações raras ficam escondidas para não serem tocadas por engano */}
      <details className="group mt-6 rounded-2xl border border-linha bg-cartao p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-tinta">
          Antes e depois da aula <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => void salvar(estadoTudoTravado(), 'Tudo travado')} disabled={ocupado} className="min-h-11 rounded-full border border-linha-forte px-4 text-sm font-semibold text-tinta">
            Travar tudo (tela de espera)
          </button>
          <button type="button" onClick={() => void salvar(estadoTudoLiberado(), 'Tudo liberado')} disabled={ocupado} className="min-h-11 rounded-full border border-linha-forte px-4 text-sm font-semibold text-tinta">
            Liberar tudo (revisão)
          </button>
        </div>
      </details>
    </section>
  );
}

function Alerta({ texto }: { texto: string }) {
  return (
    <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-urucum/40 bg-urucum/10 px-4 py-3 text-sm text-tinta">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-urucum" /> {texto}
    </p>
  );
}
