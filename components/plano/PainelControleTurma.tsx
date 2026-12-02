'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FastForward,
  KeyRound,
  Lock,
  LogOut,
  MessageSquare,
  Radio,
  RefreshCw,
  Send,
  Unlock,
  X,
} from 'lucide-react';
import {
  buscarEstadoAutenticado,
  criarGistControle,
  ENCONTROS_META,
  estadoInicioEncontro1,
  estadoTudoLiberado,
  estadoTudoTravado,
  GIST_CONFIG,
  obterGistIdAtivo,
  proximaSecaoTravada,
  salvarEstadoNoGist,
  SECOES_CONTROLE_M1,
  STORAGE_KEYS,
  type EstadoTurmaM1,
} from '@/lib/controleTurma';

const GITHUB_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=Controle+Turma+Letramento+IA';

function formatarHora(iso?: string): string {
  if (!iso) return '--:--:--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '--:--:--';
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function PainelControleTurma() {
  const [token, setToken] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [gistId, setGistId] = useState('');
  const [gistIdInput, setGistIdInput] = useState('');
  const [conectado, setConectado] = useState(false);

  const [estado, setEstado] = useState<EstadoTurmaM1>(() => estadoInicioEncontro1());
  const [mensagemInput, setMensagemInput] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [avisoSucesso, setAvisoSucesso] = useState<string | null>(null);
  const [gistCriadoId, setGistCriadoId] = useState<string | null>(null);

  const carregarDoGist = useCallback(async (tk: string, id: string) => {
    setCarregando(true);
    setErro(null);
    try {
      const novo = await buscarEstadoAutenticado(tk, id);
      setEstado(novo);
      setMensagemInput(novo.mensagem ?? '');
      setConectado(true);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao conectar ao GitHub Gist.');
      setConectado(false);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    const savedToken = window.localStorage.getItem(STORAGE_KEYS.token) ?? '';
    const activeGist = obterGistIdAtivo();
    setToken(savedToken);
    setTokenInput(savedToken);
    setGistId(activeGist);
    setGistIdInput(activeGist);
    if (savedToken && activeGist) {
      void carregarDoGist(savedToken, activeGist);
    }
  }, [carregarDoGist]);

  const persistir = useCallback(
    async (proximo: EstadoTurmaM1, feedback?: string) => {
      if (!token || !gistId) return;
      const anterior = estado;
      setEstado(proximo);
      setSalvando(true);
      setErro(null);
      setAvisoSucesso(null);
      try {
        const salvo = await salvarEstadoNoGist(token, gistId, proximo);
        setEstado(salvo);
        setAvisoSucesso(
          feedback ?? `Salvo às ${formatarHora(salvo.atualizadoEm)} — alunos recebem em ~15–30s.`,
        );
      } catch (e) {
        setEstado(anterior);
        setErro(e instanceof Error ? e.message : 'Falha ao salvar no GitHub Gist.');
      } finally {
        setSalvando(false);
      }
    },
    [estado, gistId, token],
  );

  const conectar = async (e: React.FormEvent) => {
    e.preventDefault();
    const tk = tokenInput.trim();
    const id = (GIST_CONFIG.id || gistIdInput).trim();
    if (!tk) {
      setErro('Cole seu GitHub Personal Access Token (com permissão gist).');
      return;
    }
    if (!id) {
      setErro('Informe o ID do Gist ou clique em "Criar Gist automaticamente".');
      return;
    }
    window.localStorage.setItem(STORAGE_KEYS.token, tk);
    if (!GIST_CONFIG.id) {
      window.localStorage.setItem(STORAGE_KEYS.gistIdOverride, id);
    }
    setToken(tk);
    setGistId(id);
    await carregarDoGist(tk, id);
  };

  const criarAutomaticamente = async () => {
    const tk = tokenInput.trim();
    if (!tk) {
      setErro('Primeiro cole seu GitHub Token acima para criar o Gist na sua conta.');
      return;
    }
    setCarregando(true);
    setErro(null);
    try {
      const inicial = estadoInicioEncontro1();
      const criado = await criarGistControle(tk, inicial);
      window.localStorage.setItem(STORAGE_KEYS.token, tk);
      window.localStorage.setItem(STORAGE_KEYS.gistIdOverride, criado.id);
      setToken(tk);
      setGistId(criado.id);
      setGistIdInput(criado.id);
      setGistCriadoId(criado.id);
      setEstado(inicial);
      setConectado(true);
      setAvisoSucesso(`Gist criado com sucesso (ID: ${criado.id}).`);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível criar o Gist.');
    } finally {
      setCarregando(false);
    }
  };

  const desconectar = () => {
    window.localStorage.removeItem(STORAGE_KEYS.token);
    setToken('');
    setTokenInput('');
    setConectado(false);
    setAvisoSucesso(null);
    setErro(null);
  };

  const toggleEncontro = (num: 1 | 2 | 3) => {
    const proximo: EstadoTurmaM1 = {
      ...estado,
      encontros: { ...estado.encontros, [num]: !estado.encontros[num] },
    };
    void persistir(
      proximo,
      `Encontro ${num} ${proximo.encontros[num] ? 'liberado' : 'travado'} para a turma.`,
    );
  };

  const toggleSecao = (encontro: 1 | 2 | 3, secaoId: string) => {
    const vaiAbrir = !estado.secoes[secaoId];
    const proximo: EstadoTurmaM1 = {
      ...estado,
      encontros: vaiAbrir ? { ...estado.encontros, [encontro]: true } : estado.encontros,
      secoes: { ...estado.secoes, [secaoId]: vaiAbrir },
    };
    void persistir(proximo);
  };

  const definirTodasDoEncontro = (num: 1 | 2 | 3, liberar: boolean) => {
    const novasSecoes = { ...estado.secoes };
    for (const s of SECOES_CONTROLE_M1) {
      if (s.encontro === num) novasSecoes[s.id] = liberar;
    }
    const proximo: EstadoTurmaM1 = {
      ...estado,
      encontros: { ...estado.encontros, [num]: liberar },
      secoes: novasSecoes,
    };
    void persistir(
      proximo,
      liberar ? `Todas as atividades do Encontro ${num} liberadas.` : `Encontro ${num} travado.`,
    );
  };

  const liberarProxima = () => {
    const prox = proximaSecaoTravada(estado);
    if (!prox) return;
    const proximo: EstadoTurmaM1 = {
      ...estado,
      encontros: { ...estado.encontros, [prox.encontro]: true },
      secoes: { ...estado.secoes, [prox.id]: true },
    };
    void persistir(proximo, `Liberado: E${prox.encontro} · ${prox.rotuloCurto}.`);
  };

  const enviarMensagem = (texto: string) => {
    const proximo: EstadoTurmaM1 = { ...estado, mensagem: texto.trim() };
    setMensagemInput(texto.trim());
    void persistir(
      proximo,
      texto.trim() ? 'Aviso publicado no topo da página da turma.' : 'Aviso removido da página da turma.',
    );
  };

  const proxima = proximaSecaoTravada(estado);
  const totalLiberadas = SECOES_CONTROLE_M1.filter(
    (s) => estado.encontros[s.encontro] && estado.secoes[s.id],
  ).length;

  return (
    <section
      id="controle-ao-vivo"
      aria-labelledby="controle-ao-vivo-titulo"
      className="scroll-mt-24 rounded-2xl border border-destaque/35 bg-cartao p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-destaque/30 bg-destaque/10 px-3 py-1 font-mono text-xs font-semibold text-destaque">
            <Radio className="h-3.5 w-3.5" /> Controle ao vivo da turma
          </span>
          <h2 id="controle-ao-vivo-titulo" className="mt-3 text-xl sm:text-2xl font-bold text-tinta">
            Liberação progressiva da página dos alunos
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-tinta-2">
            Escolha exatamente quais encontros e atividades aparecem em{' '}
            <code className="rounded bg-fundo px-1.5 py-0.5 font-mono text-xs text-tinta">/modulo/1/turma</code>.
            Tudo o que estiver travado fica oculto até você clicar aqui.
          </p>
        </div>

        {conectado && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {totalLiberadas}/{SECOES_CONTROLE_M1.length} visíveis
            </span>
            <button
              type="button"
              onClick={() => void carregarDoGist(token, gistId)}
              disabled={carregando || salvando}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha bg-fundo px-3.5 text-xs font-semibold text-tinta hover:border-linha-forte disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${carregando ? 'animate-spin' : ''}`} />
              Recarregar
            </button>
            <button
              type="button"
              onClick={desconectar}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha bg-fundo px-3.5 text-xs font-semibold text-tinta-2 hover:border-linha-forte hover:text-tinta"
              title="Remove o token salvo deste navegador"
            >
              <LogOut className="h-3.5 w-3.5" />
              Desconectar
            </button>
          </div>
        )}
      </div>

      {erro && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-800 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{erro}</span>
        </div>
      )}

      {avisoSucesso && (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {avisoSucesso}
          </span>
          <button
            type="button"
            onClick={() => setAvisoSucesso(null)}
            aria-label="Fechar aviso"
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {gistCriadoId && !GIST_CONFIG.id && (
        <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-100">
          <strong>Importante:</strong> o Gist foi criado com o ID{' '}
          <code className="rounded bg-fundo px-1.5 py-0.5 font-mono">{gistCriadoId}</code>. Informe esse ID para fixá-lo
          no site (em <code className="font-mono">lib/controleTurma.ts</code>) para que todos os alunos leiam
          automaticamente sem precisar de parâmetro na URL.
        </div>
      )}

      {!conectado ? (
        <form onSubmit={conectar} className="mt-6 space-y-4 rounded-xl border border-linha bg-fundo p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-tinta">
              <KeyRound className="h-4 w-4 text-destaque" />
              Conectar sua conta do GitHub (salvo só neste navegador)
            </p>
            <a
              href={GITHUB_TOKEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-destaque underline underline-offset-2"
            >
              Gerar token com permissão “gist” <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-tinta-3">
                GitHub Personal Access Token
              </span>
              <input
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="ghp_... ou github_pat_..."
                autoComplete="off"
                className="mt-1.5 w-full rounded-lg border border-linha bg-cartao px-3 py-2 text-sm text-tinta placeholder:text-tinta-3 focus:border-destaque focus:outline-none"
              />
            </label>

            {!GIST_CONFIG.id ? (
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-tinta-3">
                  ID do GitHub Gist (ou crie abaixo)
                </span>
                <input
                  type="text"
                  value={gistIdInput}
                  onChange={(e) => setGistIdInput(e.target.value)}
                  placeholder="ex: a1b2c3d4e5f6..."
                  className="mt-1.5 w-full rounded-lg border border-linha bg-cartao px-3 py-2 font-mono text-sm text-tinta placeholder:text-tinta-3 focus:border-destaque focus:outline-none"
                />
              </label>
            ) : (
              <div className="flex flex-col justify-end">
                <span className="text-xs font-semibold uppercase tracking-wide text-tinta-3">Gist configurado</span>
                <p className="mt-1.5 truncate rounded-lg border border-linha bg-cartao px-3 py-2 font-mono text-xs text-tinta-2">
                  {GIST_CONFIG.owner}/{GIST_CONFIG.id}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={carregando}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-tucupi px-5 text-sm font-bold text-sobre-destaque hover:bg-tucupi-claro disabled:opacity-50"
            >
              {carregando ? 'Conectando…' : 'Conectar painel'}
            </button>
            {!GIST_CONFIG.id && (
              <button
                type="button"
                onClick={() => void criarAutomaticamente()}
                disabled={carregando}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-linha-forte bg-cartao px-4 text-sm font-semibold text-tinta hover:bg-cartao-2 disabled:opacity-50"
              >
                Criar Gist automaticamente
              </button>
            )}
          </div>
          <p className="text-xs text-tinta-3">
            O token fica guardado apenas no <code className="font-mono">localStorage</code> do seu navegador e nunca é
            enviado para o repositório. Em computadores compartilhados, clique em <strong>Desconectar</strong> ao fim da
            aula.
          </p>
        </form>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Ação principal: Liberar próxima + atalhos */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-linha bg-fundo p-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {proxima ? (
                <button
                  type="button"
                  onClick={liberarProxima}
                  disabled={salvando}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-tucupi px-5 text-sm font-bold text-sobre-destaque transition-all hover:bg-tucupi-claro active:scale-[0.98] disabled:opacity-50"
                >
                  <FastForward className="h-4 w-4" />
                  Liberar próxima: E{proxima.encontro} · {proxima.rotuloCurto}
                </button>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Todas as 16 atividades já estão liberadas
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void persistir(estadoTudoTravado(), 'Todas as atividades travadas (modo espera).')}
                disabled={salvando}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha bg-cartao px-3.5 text-xs font-semibold text-tinta hover:border-linha-forte disabled:opacity-50"
              >
                <Lock className="h-3.5 w-3.5" /> Travar tudo
              </button>
              <button
                type="button"
                onClick={() =>
                  void persistir(estadoInicioEncontro1(), 'Pronto para começar: apenas abertura do E1 liberada.')
                }
                disabled={salvando}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha bg-cartao px-3.5 text-xs font-semibold text-tinta hover:border-linha-forte disabled:opacity-50"
              >
                Início E1
              </button>
              <button
                type="button"
                onClick={() => void persistir(estadoTudoLiberado(), 'Todos os encontros e atividades liberados.')}
                disabled={salvando}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linha bg-cartao px-3.5 text-xs font-semibold text-tinta hover:border-linha-forte disabled:opacity-50"
              >
                <Unlock className="h-3.5 w-3.5" /> Liberar tudo
              </button>
            </div>
          </div>

          {/* Aviso ao vivo para os alunos */}
          <div className="rounded-xl border border-linha bg-fundo p-4">
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-tinta-3">
              <MessageSquare className="h-3.5 w-3.5 text-destaque" />
              Aviso rápido no topo da tela dos alunos (opcional)
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              <input
                type="text"
                value={mensagemInput}
                onChange={(e) => setMensagemInput(e.target.value)}
                placeholder="Ex: Intervalo de 10 min! Voltamos às 15h30 · ou: Entrem em menti.com"
                className="min-w-[220px] flex-1 rounded-lg border border-linha bg-cartao px-3 py-2 text-sm text-tinta placeholder:text-tinta-3 focus:border-destaque focus:outline-none"
              />
              <button
                type="button"
                onClick={() => enviarMensagem(mensagemInput)}
                disabled={salvando}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-tucupi px-4 text-xs font-bold text-sobre-destaque hover:bg-tucupi-claro disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" /> Publicar aviso
              </button>
              {estado.mensagem && (
                <button
                  type="button"
                  onClick={() => enviarMensagem('')}
                  disabled={salvando}
                  className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-linha bg-cartao px-3 text-xs font-semibold text-tinta-2 hover:text-tinta"
                >
                  Limpar
                </button>
              )}
            </div>
          </div>

          {/* Grade dos 3 Encontros com chave geral + chaves individuais */}
          <div className="grid gap-4 lg:grid-cols-3">
            {ENCONTROS_META.map((enc) => {
              const aberto = Boolean(estado.encontros[enc.numero]);
              const secoesDoEncontro = SECOES_CONTROLE_M1.filter((s) => s.encontro === enc.numero);
              const qtdAbertas = secoesDoEncontro.filter((s) => estado.secoes[s.id]).length;

              return (
                <div
                  key={enc.id}
                  className={`flex flex-col rounded-xl border p-4 transition-colors ${
                    aberto ? 'border-destaque/40 bg-fundo' : 'border-linha bg-fundo/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-linha-suave">
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase text-destaque">
                        Encontro {enc.numero}
                      </span>
                      <p className="mt-0.5 text-sm font-bold text-tinta leading-snug">{enc.titulo}</p>
                      <p className="mt-1 text-xs text-tinta-3">
                        {aberto ? `${qtdAbertas}/${secoesDoEncontro.length} seções liberadas` : 'Encontro travado'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleEncontro(enc.numero)}
                      disabled={salvando}
                      aria-pressed={aberto}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors disabled:opacity-50 ${
                        aberto
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                          : 'border border-linha-forte bg-cartao text-tinta-2 hover:text-tinta'
                      }`}
                    >
                      {aberto ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                      {aberto ? 'Aberto' : 'Travado'}
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => definirTodasDoEncontro(enc.numero, true)}
                      disabled={salvando}
                      className="font-semibold text-destaque hover:underline disabled:opacity-50"
                    >
                      Liberar todas
                    </button>
                    <span className="text-tinta-3">·</span>
                    <button
                      type="button"
                      onClick={() => definirTodasDoEncontro(enc.numero, false)}
                      disabled={salvando}
                      className="font-semibold text-tinta-3 hover:text-tinta hover:underline disabled:opacity-50"
                    >
                      Travar todas
                    </button>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {secoesDoEncontro.map((s) => {
                      const ativa = Boolean(estado.secoes[s.id]);
                      const visivelDeFato = aberto && ativa;
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => toggleSecao(enc.numero, s.id)}
                            disabled={salvando}
                            aria-pressed={ativa}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors disabled:opacity-50 ${
                              visivelDeFato
                                ? 'border-emerald-500/35 bg-emerald-500/10 text-tinta'
                                : ativa
                                  ? 'border-amber-500/30 bg-amber-500/5 text-tinta-2'
                                  : 'border-linha bg-cartao text-tinta-2 hover:border-linha-forte'
                            }`}
                          >
                            <span className="min-w-0">
                              <span className="block font-mono text-[11px] text-tinta-3">{s.minutos}</span>
                              <span className="block truncate font-semibold text-tinta">{s.rotuloCurto}</span>
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                visivelDeFato
                                  ? 'bg-emerald-600 text-white'
                                  : ativa
                                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                                    : 'bg-fundo text-tinta-3'
                              }`}
                            >
                              {visivelDeFato ? 'Visível' : ativa ? 'Encontro travado' : 'Travada'}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
