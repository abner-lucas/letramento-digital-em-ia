/**
 * Controle em tempo real de liberação das seções da página da turma (/modulo/1/turma)
 * usando um GitHub Gist público como estado compartilhado.
 *
 * - Alunos leem via `gist.githubusercontent.com` (CDN sem limite de 60 req/h por IP,
 *   seguro para toda a turma conectada no mesmo Wi-Fi da escola).
 * - Professor escreve via `api.github.com/gists/<id>` usando seu GitHub Token salvo
 *   apenas no `localStorage` do próprio navegador (nunca no código-fonte).
 */

export interface SecaoControle {
  id: string;
  encontro: 1 | 2 | 3;
  minutos: string;
  titulo: string;
  rotuloCurto: string;
}

export interface EstadoTurmaM1 {
  versao: 1;
  atualizadoEm: string;
  mensagem?: string;
  encontros: Record<1 | 2 | 3, boolean>;
  secoes: Record<string, boolean>;
}

/**
 * Configuração do GitHub Gist que guarda o estado da turma do Módulo 1.
 * Quando `id` estiver preenchido, a página da turma sincroniza automaticamente.
 */
export const GIST_CONFIG = {
  owner: 'abner-lucas',
  id: process.env.NEXT_PUBLIC_TURMA_GIST_ID || 'dacbb7bde0ac899b1b77063c8926d16a',
  arquivo: 'estado-turma-m1.json',
} as const;

export const STORAGE_KEYS = {
  token: 'letramento_ia_gh_token',
  gistIdOverride: 'letramento_ia_gist_id',
  cacheEstado: 'letramento_ia_m1_estado_cache',
} as const;

export const SECOES_CONTROLE_M1: SecaoControle[] = [
  // Encontro 1
  { id: 'abertura-1', encontro: 1, minutos: '0–10 min', titulo: 'Qual app de IA você usou nas últimas 24h?', rotuloCurto: 'Abertura' },
  { id: 'tipos-ia', encontro: 1, minutos: '10–35 min', titulo: 'Os diferentes tipos de IA', rotuloCurto: 'Tipos de IA' },
  { id: 'tokens', encontro: 1, minutos: '35–70 min', titulo: 'Oficina dos tokens', rotuloCurto: 'Tokens' },
  { id: 'desafio-marajo', encontro: 1, minutos: '80–110 min', titulo: 'Desafio · Frases do Marajó em tokens', rotuloCurto: 'Frases do Marajó' },
  { id: 'quiz-1', encontro: 1, minutos: '110–135 min', titulo: 'Quiz do Encontro 1', rotuloCurto: 'Quiz E1' },

  // Encontro 2
  { id: 'retomada-2', encontro: 2, minutos: '0–10 min', titulo: 'Em uma palavra: o que é um token?', rotuloCurto: 'Retomada' },
  { id: 'embeddings', encontro: 2, minutos: '10–40 min', titulo: 'Embeddings: o mapa das palavras do Marajó', rotuloCurto: 'Embeddings' },
  { id: 'probabilidade-2', encontro: 2, minutos: '40–55 min', titulo: 'A próxima palavra mais provável', rotuloCurto: 'Probabilidade' },
  { id: 'pipeline', encontro: 2, minutos: '65–105 min', titulo: 'O caminho completo + diagrama no tldraw', rotuloCurto: 'Caminho + tldraw' },
  { id: 'quiz-2', encontro: 2, minutos: '105–130 min', titulo: 'Quiz do Encontro 2', rotuloCurto: 'Quiz E2' },

  // Encontro 3
  { id: 'retomada-3', encontro: 3, minutos: '0–10 min', titulo: 'Retomada: o caminho da IA', rotuloCurto: 'Retomada' },
  { id: 'alucinacoes', encontro: 3, minutos: '10–40 min', titulo: 'Caça às alucinações em Breves', rotuloCurto: 'Alucinações' },
  { id: 'arriscado-seguro', encontro: 3, minutos: '40–55 min', titulo: 'Quando desconfiar mais: arriscado × seguro', rotuloCurto: 'Arriscado × seguro' },
  { id: 'nao-pensa', encontro: 3, minutos: '65–80 min', titulo: 'A IA não pensa como gente', rotuloCurto: 'A IA não pensa' },
  { id: 'crie-seu-caso', encontro: 3, minutos: '95–120 min', titulo: 'Crie seu próprio caso', rotuloCurto: 'Crie seu caso' },
  { id: 'quiz-final', encontro: 3, minutos: '120–140 min', titulo: 'Quiz final do Módulo 1', rotuloCurto: 'Quiz final' },
];

export const ENCONTROS_META: { numero: 1 | 2 | 3; id: string; titulo: string }[] = [
  { numero: 1, id: 'encontro-1', titulo: 'O que é IA e como ela lê palavras' },
  { numero: 2, id: 'encontro-2', titulo: 'Como a IA “entende” e gera respostas' },
  { numero: 3, id: 'encontro-3', titulo: 'O que a IA não faz e como usar com consciência' },
];

export function estadoTudoLiberado(): EstadoTurmaM1 {
  const secoes: Record<string, boolean> = {};
  for (const s of SECOES_CONTROLE_M1) secoes[s.id] = true;
  return {
    versao: 1,
    atualizadoEm: new Date().toISOString(),
    mensagem: '',
    encontros: { 1: true, 2: true, 3: true },
    secoes,
  };
}

export function estadoTudoTravado(): EstadoTurmaM1 {
  const secoes: Record<string, boolean> = {};
  for (const s of SECOES_CONTROLE_M1) secoes[s.id] = false;
  return {
    versao: 1,
    atualizadoEm: new Date().toISOString(),
    mensagem: '',
    encontros: { 1: false, 2: false, 3: false },
    secoes,
  };
}

export function estadoInicioEncontro1(): EstadoTurmaM1 {
  const base = estadoTudoTravado();
  base.encontros[1] = true;
  base.secoes['abertura-1'] = true;
  return base;
}

export function normalizarEstado(raw: unknown): EstadoTurmaM1 {
  const base = estadoTudoTravado();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<EstadoTurmaM1>;
  const encontros = {
    1: Boolean(obj.encontros?.[1]),
    2: Boolean(obj.encontros?.[2]),
    3: Boolean(obj.encontros?.[3]),
  };
  const secoes: Record<string, boolean> = {};
  for (const s of SECOES_CONTROLE_M1) {
    secoes[s.id] = Boolean(obj.secoes?.[s.id]);
  }
  return {
    versao: 1,
    atualizadoEm: typeof obj.atualizadoEm === 'string' ? obj.atualizadoEm : new Date().toISOString(),
    mensagem: typeof obj.mensagem === 'string' ? obj.mensagem : '',
    encontros,
    secoes,
  };
}

/** Retorna a próxima seção ainda travada na ordem da aula (ou null se tudo já estiver liberado). */
export function proximaSecaoTravada(estado: EstadoTurmaM1): SecaoControle | null {
  for (const s of SECOES_CONTROLE_M1) {
    if (!estado.encontros[s.encontro] || !estado.secoes[s.id]) {
      return s;
    }
  }
  return null;
}

/** Verifica se uma seção está efetivamente visível para o aluno (tanto o Encontro quanto a seção liberados). */
export function secaoVisivel(estado: EstadoTurmaM1, encontro: 1 | 2 | 3, secaoId: string): boolean {
  return Boolean(estado.encontros[encontro] && estado.secoes[secaoId]);
}

/** Resolve o Gist ID efetivo (configuração fixa do projeto ou override local para testes). */
export function obterGistIdAtivo(): string {
  if (GIST_CONFIG.id) return GIST_CONFIG.id;
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('gist');
    if (param) return param.trim();
    const saved = window.localStorage.getItem(STORAGE_KEYS.gistIdOverride);
    if (saved) return saved.trim();
  }
  return '';
}

/** Leitura pública via CDN do GitHub Gist (sem limite de 60 req/h por IP). */
export async function buscarEstadoPublico(gistId: string): Promise<EstadoTurmaM1> {
  const url = `https://gist.githubusercontent.com/${GIST_CONFIG.owner}/${gistId}/raw/${GIST_CONFIG.arquivo}?t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Falha ao ler estado da turma (HTTP ${res.status}).`);
  }
  const data = await res.json();
  return normalizarEstado(data);
}

/** Leitura autenticada via API do GitHub (sem cache de CDN, ideal para o painel do professor). */
export async function buscarEstadoAutenticado(token: string, gistId: string): Promise<EstadoTurmaM1> {
  const res = await fetch(`https://api.github.com/gists/${gistId}?t=${Date.now()}`, {
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Erro ao carregar Gist (HTTP ${res.status}). Verifique o token e o ID do Gist.`);
  }
  const gist = await res.json();
  const content = gist?.files?.[GIST_CONFIG.arquivo]?.content;
  if (!content) {
    return estadoInicioEncontro1();
  }
  return normalizarEstado(JSON.parse(content));
}

/** Atualiza o Gist com o novo estado de liberação da turma. */
export async function salvarEstadoNoGist(
  token: string,
  gistId: string,
  estado: EstadoTurmaM1,
): Promise<EstadoTurmaM1> {
  const atualizado: EstadoTurmaM1 = {
    ...estado,
    versao: 1,
    atualizadoEm: new Date().toISOString(),
  };
  const res = await fetch(`https://api.github.com/gists/${gistId}`, {
    method: 'PATCH',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      files: {
        [GIST_CONFIG.arquivo]: {
          content: JSON.stringify(atualizado, null, 2),
        },
      },
    }),
  });
  if (!res.ok) {
    const detalhe = await res.text().catch(() => '');
    throw new Error(`Não foi possível salvar no Gist (HTTP ${res.status}). ${detalhe.slice(0, 120)}`);
  }
  return atualizado;
}

/** Cria um novo Gist público inicial na conta do professor e retorna seu ID. */
export async function criarGistControle(
  token: string,
  estadoInicial: EstadoTurmaM1 = estadoInicioEncontro1(),
): Promise<{ id: string; htmlUrl: string }> {
  const res = await fetch('https://api.github.com/gists', {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      description: 'Controle ao vivo — Letramento Digital em IA (Módulo 1 · Turma)',
      public: true,
      files: {
        [GIST_CONFIG.arquivo]: {
          content: JSON.stringify(estadoInicial, null, 2),
        },
      },
    }),
  });
  if (!res.ok) {
    const detalhe = await res.text().catch(() => '');
    throw new Error(`Não foi possível criar o Gist (HTTP ${res.status}). ${detalhe.slice(0, 120)}`);
  }
  const data = await res.json();
  return { id: String(data.id), htmlUrl: String(data.html_url) };
}
