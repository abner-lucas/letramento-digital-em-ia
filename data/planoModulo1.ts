/**
 * Plano de aula do Módulo 1 — Roteiro do Professor, em 3 encontros.
 *
 * Base: roteiro do Notion "Módulo 1 — Fundamentos (Roteiro do Professor)"
 * reorganizado em 3 encontros presenciais de 150 minutos (com intervalo de
 * 10 min), contextualizados para Breves e o Arquipélago do Marajó.
 *
 * O site NÃO coleta respostas (não há banco de dados). Toda atividade que gera
 * resposta de aluno acontece em uma ferramenta da conta do professor, e o campo
 * `coleta` diz onde o professor encontra essas respostas depois.
 * Para trocar um link, edite só este arquivo.
 */

export const SITE_URL = 'https://abner-lucas.github.io/letramento-digital-em-ia';
export const NOTION_URL =
  'https://app.notion.com/p/profbrunopereira/M-dulo-1-Fundamentos-Roteiro-do-Professor-3f2dde8b8c80819b8686d7c7183ad651';

export type Material = {
  tipo: 'Apostila' | 'Site' | 'Projetar' | 'Offline';
  nome: string;
  /** Caminho interno do site (sem basePath). PDFs começam com /apostilas/. */
  href: string;
  nota?: string;
};

export type Ferramenta = 'Mentimeter' | 'Padlet' | 'Kahoot' | 'Site' | 'IA' | 'Tokenizador' | 'tldraw';

export interface Recurso {
  nome: string;
  ferramenta: Ferramenta;
  /** Link que o aluno abre (participação). */
  url?: string;
  /** Link de edição/apresentação do professor. */
  urlProfessor?: string;
  /** Âncora da atividade na página da turma (atividades que rodam no site). */
  ancora?: string;
  /** Onde o professor encontra as respostas dos alunos. */
  coleta?: string;
  /** Como o aluno entra (ex.: código na tela). */
  acesso?: string;
}

export interface Bloco {
  inicio: number;
  fim: number;
  titulo: string;
  ferramenta?: string;
  descricao: string[];
  recursos?: Recurso[];
}

export interface Encontro {
  id: 'encontro-1' | 'encontro-2' | 'encontro-3';
  numero: 1 | 2 | 3;
  titulo: string;
  topicos: string;
  objetivo: string;
  duracao: number;
  ferramentas: string[];
  blocos: Bloco[];
  /** Como a participação de cada aluno fica registrada para o professor. */
  registro: string[];
  recompensa: string;
  /** Material de apoio do professor: apostila, seções do site e o que projetar. */
  material?: Material[];
  /** Gabarito / respostas esperadas para conduzir as atividades. */
  gabarito?: { titulo: string; itens: string[] }[];
}

export const PLANO = {
  titulo: 'Módulo 1 — Fundamentos (Roteiro do Professor)',
  resumo:
    'Roteiro do professor para 3 encontros presenciais de 150 minutos (com intervalo de 10 min em cada), cobrindo os Tópicos 3 a 8 do Módulo 1 com exemplos situados em Breves e no Marajó.',
  logica:
    'Cada encontro tem foco único e progressivo, sem repetição: o Encontro 1 explora tipos de IA e tokens (com termos do Marajó como "churamba"); o Encontro 2 abre a máquina por dentro com embeddings, probabilidade e o diagrama do caminho da resposta no tldraw; o Encontro 3 trabalha alucinações, limites e as 4 regras de ouro. Os Kahoots trazem cenários inéditos de aplicação (nunca repetindo perguntas dos slides), e o Mentimeter fica sob controle do professor (Presenter Pace) para evitar que alunos avancem antes da hora.',
  coleta:
    'O site não guarda respostas. Tudo o que os alunos produzem fica na sua conta: postagens no Padlet (com nome do autor), respostas no Mentimeter (aba "Resultados" de cada apresentação) e notas no Kahoot (relatório ao final de cada jogo, exportável em planilha).',
};

/* Ferramentas na conta do professor ---------------------------------------- */

const MENTI = {
  e1: { edit: 'https://www.mentimeter.com/app/presentation/alm4wsfh13tyf7ktbk835te6nvonfunf/edit', present: 'https://www.mentimeter.com/app/presentation/alm4wsfh13tyf7ktbk835te6nvonfunf/present' },
  e2: { edit: 'https://www.mentimeter.com/app/presentation/al1i1nac6gv59fkza2ya5pcqea6hthqu/edit', present: 'https://www.mentimeter.com/app/presentation/al1i1nac6gv59fkza2ya5pcqea6hthqu/present' },
  e3: { edit: 'https://www.mentimeter.com/app/presentation/alyfswf2a8z9c18ff5jdkn2ntbpgtmde/edit', present: 'https://www.mentimeter.com/app/presentation/alyfswf2a8z9c18ff5jdkn2ntbpgtmde/present' },
};
const PADLET = {
  e1: 'https://padlet.com/prof_abner_ti/m1-e1-tipos-de-ia-no-dia-a-dia-s025iwmcfka1t1h8a8bg',
  e23: 'https://padlet.com/prof_abner_ti/m1-e2-e-e3-murais-da-turma-s025iwmnuhdk3fkw11z6',
};
const KAHOOT = {
  e1: 'https://create.kahoot.it/creator/d388367e-eb31-4f91-bcb9-aefc6554f0e2',
  e2: 'https://create.kahoot.it/creator/1da16fc2-236c-40c6-8309-d9b127f4d898',
  e3casos: 'https://create.kahoot.it/creator/e2425d6a-c2da-4c1e-bfe0-57fe6632af24',
  e3final: 'https://create.kahoot.it/creator/fa53f8bc-ea9f-43a1-895d-15d25aab4f00',
};

const ACESSO_MENTI = 'Aluno entra em menti.com e digita o código da tela projetada. A votação fica bloqueada até você liberar cada slide.';
const ACESSO_KAHOOT = 'Abra o quiz, clique em "Iniciar" → "Clássico"; o aluno entra em kahoot.it com o PIN da tela.';
const COLETA_MENTI = 'Mentimeter → abra a apresentação → aba "Resultados" (respostas da sessão).';
const COLETA_KAHOOT = 'Kahoot → "Relatórios" → escolha o jogo: nota e acertos por aluno, exportável em planilha.';
const COLETA_PADLET = 'Padlet → postagens no mural com nome da dupla; use "Compartilhar" → "Exportar" para salvar em PDF ou planilha.';

const mentiRecurso = (nome: string, k: keyof typeof MENTI): Recurso => ({
  nome,
  ferramenta: 'Mentimeter',
  urlProfessor: MENTI[k].present,
  acesso: ACESSO_MENTI,
  coleta: COLETA_MENTI,
});
const kahootRecurso = (nome: string, url: string): Recurso => ({
  nome,
  ferramenta: 'Kahoot',
  urlProfessor: url,
  acesso: ACESSO_KAHOOT,
  coleta: COLETA_KAHOOT,
});

/**
 * Encontros em exibição nas páginas do plano.
 */
export const ENCONTROS_LIBERADOS: number[] = [1, 2, 3];
export const encontroLiberado = (numero: number) => ENCONTROS_LIBERADOS.includes(numero);

const LINKS_PROFESSOR_TODOS = [
  { nome: 'Mentimeter — Encontro 1 (editar)', url: MENTI.e1.edit, encontros: [1] },
  { nome: 'Mentimeter — Encontro 2 (editar)', url: MENTI.e2.edit, encontros: [2] },
  { nome: 'Mentimeter — Encontro 3 (editar)', url: MENTI.e3.edit, encontros: [3] },
  { nome: 'Padlet — Encontro 1', url: PADLET.e1, encontros: [1] },
  { nome: 'Padlet — Encontros 2 e 3', url: PADLET.e23, encontros: [2, 3] },
  { nome: 'Kahoot — Encontro 1', url: KAHOOT.e1, encontros: [1] },
  { nome: 'Kahoot — Encontro 2', url: KAHOOT.e2, encontros: [2] },
  { nome: 'Kahoot — Encontro 3: casos do dia a dia (extra)', url: KAHOOT.e3casos, encontros: [3] },
  { nome: 'Kahoot — Encontro 3: quiz final', url: KAHOOT.e3final, encontros: [3] },
];

export const LINKS_PROFESSOR = LINKS_PROFESSOR_TODOS.filter((l) => l.encontros.some(encontroLiberado));

export const ENCONTROS: Encontro[] = [
  {
    id: 'encontro-1',
    numero: 1,
    titulo: 'Que IA é essa? Tipos de IA e tokens',
    topicos: 'Tópicos 3 (Os diferentes tipos de IA) e 4 (Como a IA "lê" o que você escreve: os tokens)',
    objetivo:
      'O aluno distingue os diferentes tipos de IA do dia a dia e explica, com as próprias palavras, o que é um token e por que termos do Marajó (como "churamba") viram mais pedaços que palavras comuns.',
    duracao: 150,
    ferramentas: [
      'Mentimeter — abertura, socialização dos tokens e bilhete de saída (votação sob controle do professor)',
      'Padlet — mural dos tipos de IA, ficha da oficina de tokens e desafio de frases do Marajó',
      'OpenAI Tokenizer (principal, limpo e sem login) ou Tiktokenizer — oficina de tokens no celular',
      'Kahoot — quiz de aplicação prática (10 itens inéditos, sem repetir os slides)',
      'Celulares/notebooks liberados nas oficinas',
    ],
    blocos: [
      {
        inicio: 0, fim: 10, titulo: 'Abertura — "Qual IA você já usou hoje sem perceber?"', ferramenta: 'Mentimeter',
        descricao: [
          'Libere a nuvem de palavras no Mentimeter: "Qual app de IA você usou nas últimas 24h?". Colete ao vivo (Spotify, Instagram, Google Maps, Face ID, TikTok…) e conecte: "muita gente aqui em Breves já usa várias IAs diferentes todos os dias sem nem perceber".',
        ],
        recursos: [mentiRecurso('Mentimeter do Encontro 1 (slides 1–2)', 'e1')],
      },
      {
        inicio: 10, fim: 35, titulo: 'Os diferentes tipos de IA', ferramenta: 'Padlet classificatório',
        descricao: [
          'Padlet com 6 colunas: IA de linguagem, de imagem, de recomendação, de rotas, de voz e de busca. Cada grupo posta 2 apps que usa no dia a dia na coluna certa, pelo celular.',
          'Puxe 2 ou 3 exemplos em plenária (corrigindo ao vivo caso alguém coloque ChatGPT em voz ou recomendação) e destaque que o curso foca na "IA de linguagem".',
        ],
        recursos: [{ nome: 'Padlet "Tipos de IA no dia a dia"', ferramenta: 'Padlet', url: PADLET.e1, coleta: COLETA_PADLET }],
      },
      {
        inicio: 35, fim: 70, titulo: 'Oficina dos tokens — como a IA divide textos', ferramenta: 'OpenAI Tokenizer, em duplas',
        descricao: [
          'Apresente a metáfora da farinha de mandioca (slide 3 do Menti): a IA rala a frase em pedacinhos (tokens) antes de trabalhar com ela.',
          'Cada dupla abre o OpenAI Tokenizer (limpo e sem login) e testa 3 palavras da nossa realidade no Marajó — churamba (a água da lavagem do açaí no despolpamento), igarapé e Breves (ou Marajó) — e 3 palavras comuns — computador, felicidade e inteligência.',
          'Anotam quantos tokens cada uma virou e postam a ficha na coluna "Ficha · Oficina dos tokens" do Padlet. Socialize no Menti (slide 4): qual palavra regional quebrou em mais pedaços? Conecte: a IA leu muito mais texto de fora do que vocabulário marajoara.',
        ],
        recursos: [
          { nome: 'OpenAI Tokenizer (recomendado)', ferramenta: 'Tokenizador', url: 'https://platform.openai.com/tokenizer' },
          { nome: 'Tiktokenizer (alternativa)', ferramenta: 'Tokenizador', url: 'https://tiktokenizer.vercel.app/' },
          { nome: 'Ficha da oficina (coluna do Padlet)', ferramenta: 'Padlet', url: PADLET.e1, coleta: COLETA_PADLET },
          mentiRecurso('Mentimeter do Encontro 1 (slides 3–4)', 'e1'),
        ],
      },
      {
        inicio: 70, fim: 80, titulo: 'Intervalo (10 minutos)', ferramenta: 'Pausa',
        descricao: ['Pausa curta para água, banheiro e descanso de tela antes da segunda metade do encontro.'],
      },
      {
        inicio: 80, fim: 110, titulo: 'Desafio — "Frases do Marajó em tokens"', ferramenta: 'OpenAI Tokenizer + Padlet, em duplas',
        descricao: [
          'Cada dupla cria 1 frase curta e bem-humorada usando vocabulário de Breves e do Marajó (ex.: "Derramei a churamba do açaí na estiva do porto de Breves antes da rabeta sair") e mede quantos tokens ela consome no OpenAI Tokenizer.',
          'Em seguida, trocam 2 termos regionais por palavras comuns do português padrão e comparam se o número de tokens diminuiu. Postam o "antes e depois" na coluna "Desafio · Frases do Marajó em tokens" no Padlet.',
          'Leia em voz alta 3 ou 4 frases engraçadas da turma para fechar o conceito de forma leve e memorável.',
        ],
        recursos: [
          { nome: 'OpenAI Tokenizer', ferramenta: 'Tokenizador', url: 'https://platform.openai.com/tokenizer' },
          { nome: 'Padlet — coluna "Desafio · Frases do Marajó em tokens"', ferramenta: 'Padlet', url: PADLET.e1, coleta: COLETA_PADLET },
        ],
      },
      {
        inicio: 110, fim: 135, titulo: 'Avaliação gamificada — Quiz de aplicação', ferramenta: 'Kahoot',
        descricao: [
          'Quiz de 10 perguntas inéditas de aplicação prática (nenhuma repetida do Mentimeter): situações do cotidiano em Breves para identificar tipos de IA, raciocinar sobre quebra de tokens em palavras novas/regionais e entender custo/velocidade de processamento.',
          'Use cada pergunta como mini-aprendizagem: comente por 20 segundos o "porquê" da resposta certa antes de avançar.',
        ],
        recursos: [kahootRecurso('Kahoot "Tipos de IA e tokens"', KAHOOT.e1)],
      },
      {
        inicio: 135, fim: 145, titulo: 'Bilhete de saída', ferramenta: 'Mentimeter',
        descricao: ['Autoavaliação de 1 a 5 (slide 5) e uma frase curta sobre o que cada aluno leva do encontro (slide 6).'],
        recursos: [mentiRecurso('Mentimeter do Encontro 1 (slides 5–6)', 'e1')],
      },
      {
        inicio: 145, fim: 150, titulo: 'Encerramento + gancho para o Encontro 2', ferramenta: 'Site',
        descricao: [
          'Reconheça a dupla com a frase mais criativa no desafio de tokens do Marajó.',
          'Anuncie: "agora que vocês sabem como a IA rala o texto em tokens, no próximo encontro vamos abrir a máquina por dentro e seguir o caminho completo da pergunta até a resposta".',
        ],
      },
    ],
    registro: [
      'Padlet: posts dos grupos nas 6 colunas + ficha dos tokens + frase do desafio do Marajó (com nome da dupla e turma).',
      'Kahoot: nota e acertos de cada aluno no relatório do jogo.',
      'Mentimeter: nuvem de palavras, palavra que mais quebrou e bilhete de saída.',
    ],
    recompensa: 'Reconhecimento da dupla com a frase mais criativa no desafio de tokens do Marajó.',
    material: [
      { tipo: 'Apostila', nome: 'Apostila do Módulo 1 (PDF oficial)', href: '/apostilas/modulo-1-fundamentos.pdf', nota: 'Tópicos 3 e 4 — os diferentes tipos de IA e como a IA lê em tokens.' },
      { tipo: 'Site', nome: 'Seção 3 — Os diferentes tipos de IA', href: '/modulo/1#tipos-ia', nota: 'Apoio para revisar as 6 categorias depois do Padlet.' },
      { tipo: 'Site', nome: 'Seção 4 — Como a IA lê (tokens)', href: '/modulo/1#tokens', nota: 'Metáfora da mandioca ralada e simulador de tokens no navegador.' },
    ],
    gabarito: [
      {
        titulo: 'Classificação das 6 categorias de IA (atenção aos erros comuns)',
        itens: [
          'Linguagem: ChatGPT, Gemini, Claude, DeepSeek (foco do curso).',
          'Imagem: Face ID, filtros do Instagram/TikTok, Google Lens, geradores de imagem.',
          'Recomendação: TikTok (Para Você), Spotify, YouTube, Netflix, Shopee.',
          'Rotas: Google Maps, Waze, Uber/99 (cálculo de trajeto e trânsito).',
          'Voz: Alexa, Siri, Google Assistente, transcrição de áudio do WhatsApp.',
          'Busca: Google Search com resumo de IA, Perplexity.',
        ],
      },
      {
        titulo: 'Oficina dos tokens — o que esperar com palavras do Marajó',
        itens: [
          'Palavras regionais como "churamba" e "igarapé" costumam quebrar em 3 ou 4 tokens porque aparecem pouco nos dados de treino em inglês/português padrão.',
          'Palavras comuns como "computador" ou "inteligência" tendem a virar 1 ou 2 tokens.',
          'Conclusão prática: a IA não "conhece" significados — ela junta pedaços conhecidos (subpalavras).',
        ],
      },
    ],
  },
  {
    id: 'encontro-2',
    numero: 2,
    titulo: 'Por dentro da máquina: embeddings e o caminho da resposta',
    topicos: 'Tópico 5 (O passo a passo: o que acontece quando você digita), com embeddings e a previsão da próxima palavra',
    objetivo:
      'O aluno explica o que é um embedding, reconhece que palavras parecidas ficam "perto" no mapa da linguagem e desenha/explica os 5 passos que a IA percorre entre a pergunta e a resposta.',
    duracao: 150,
    ferramentas: [
      'Mentimeter — retomada, previsão de palavras do Marajó e bilhete de saída (votação sob controle do professor)',
      'Site (página da turma) — mapa das palavras (embeddings) e caminho da resposta animado',
      'tldraw — desenho do diagrama do caminho da resposta em duplas (sem login)',
      'Padlet — entrega do diagrama do caminho da resposta (coluna do Encontro 2)',
      'Kahoot — quiz de aplicação prática (10 itens inéditos, sem repetir os slides)',
      'Celulares/notebooks liberados nas oficinas',
    ],
    blocos: [
      {
        inicio: 0, fim: 10, titulo: 'Retomada ativa — "O que é um token?"', ferramenta: 'Mentimeter',
        descricao: ['Nuvem de palavras "Em uma palavra: o que é um token?". Reative rapidamente o Encontro 1 (lembrando o caso da "churamba").'],
        recursos: [mentiRecurso('Mentimeter do Encontro 2 (slides 1–2)', 'e2')],
      },
      {
        inicio: 10, fim: 40, titulo: 'Embeddings — o mapa das palavras do Marajó', ferramenta: 'Site, em grupos',
        descricao: [
          'Em grupos, na página da turma, agrupam 12 palavras soltas (rio, igarapé, furo, açaí, cupuaçu, bacuri, rabeta, barco, bicicleta, escola, professor, aluno) pelo que "têm a ver" — antes de qualquer explicação técnica.',
          'Depois que todos terminarem, revele o conceito de embedding (slide 3 do Menti — "mapa de coordenadas da floresta") e compare com o agrupamento dos grupos. Pergunte: "por que rio e igarapé ficaram perto, enquanto cupuaçu e bicicleta ficaram longe?".',
        ],
        recursos: [
          { nome: 'Mapa das palavras (página da turma)', ferramenta: 'Site', ancora: 'embeddings' },
          mentiRecurso('Mentimeter do Encontro 2 (slide 3)', 'e2'),
        ],
      },
      {
        inicio: 40, fim: 55, titulo: 'A próxima palavra mais provável', ferramenta: 'Mentimeter',
        descricao: [
          'Dois testes rápidos no Mentimeter (slides 4–5): primeiro uma frase muito conhecida ("Breves fica localizada no arquipélago do…") e depois uma super local ("A água que sobra quando a gente lava o açaí no despolpamento se chama…").',
          'Mostre o contraste: a IA acerta fácil o que aparece milhares de vezes na internet ("Marajó"), mas chuta errado quando o padrão é local ("churamba") — porque ela calcula probabilidade, não sabe se é verdade.',
        ],
        recursos: [mentiRecurso('Mentimeter do Encontro 2 (slides 4–5)', 'e2')],
      },
      {
        inicio: 55, fim: 65, titulo: 'Intervalo (10 minutos)', ferramenta: 'Pausa',
        descricao: ['Pausa curta antes da oficina prática de criação no tldraw.'],
      },
      {
        inicio: 65, fim: 105, titulo: 'O caminho completo: do seu texto à resposta', ferramenta: 'Site + tldraw + Padlet, em duplas',
        descricao: [
          'Primeiro, acompanhem juntos no telão (página da turma) a frase "Escreva uma história sobre a churamba do açaí em Breves" passando pelos 5 passos: (1) quebra em tokens, (2) vira números (embeddings), (3) cálculo de padrões, (4) palavra por palavra, (5) resposta pronta.',
          'Em seguida, cada dupla abre o tldraw (sem login) e desenha o seu próprio diagrama dos 5 passos usando retângulos e setas para uma pergunta sobre Breves (ex.: "Explique por que o açaí é importante para a economia de Breves").',
          'Exportam o diagrama (Menu ☰ → Exportar → PNG, ou print) e postam no Padlet na coluna "E2 · O caminho da resposta (tldraw)". Puxe 2 duplas para apresentar no telão.',
        ],
        recursos: [
          { nome: 'Caminho da resposta animado (página da turma)', ferramenta: 'Site', ancora: 'pipeline' },
          { nome: 'tldraw (quadro em branco, sem login)', ferramenta: 'tldraw', url: 'https://www.tldraw.com/' },
          { nome: 'Padlet — coluna "E2 · O caminho da resposta (tldraw)"', ferramenta: 'Padlet', url: PADLET.e23, coleta: COLETA_PADLET },
        ],
      },
      {
        inicio: 105, fim: 130, titulo: 'Avaliação gamificada — Quiz de aplicação', ferramenta: 'Kahoot',
        descricao: [
          'Quiz de 10 perguntas inéditas de aplicação (nenhuma repetida do Mentimeter): novos agrupamentos semânticos do Marajó, o que acontece se mudarmos uma etapa do pipeline e por que a IA erra fatos locais mesmo escrevendo bonito.',
        ],
        recursos: [kahootRecurso('Kahoot "Embeddings e o caminho da resposta"', KAHOOT.e2)],
      },
      {
        inicio: 130, fim: 145, titulo: 'Bilhete de saída', ferramenta: 'Mentimeter',
        descricao: ['Autoavaliação de 1 a 5 (slide 6) e pergunta aberta: "Qual passo do caminho da IA mais te surpreendeu? Por quê?" (slide 7).'],
        recursos: [mentiRecurso('Mentimeter do Encontro 2 (slides 6–7)', 'e2')],
      },
      {
        inicio: 145, fim: 150, titulo: 'Encerramento + gancho para o Encontro 3', ferramenta: 'Site',
        descricao: [
          'Reconheça a dupla com o diagrama do tldraw mais claro no Padlet.',
          'Anuncie: "no próximo encontro vamos descobrir por que a IA às vezes inventa coisas sobre Breves com toda a confiança do mundo — e como não cair nessa".',
        ],
      },
    ],
    registro: [
      'Padlet: imagem do diagrama dos 5 passos (tldraw) de cada dupla na coluna "E2 · O caminho da resposta".',
      'Kahoot: nota e acertos de cada aluno no relatório do jogo.',
      'Mentimeter: retomada, votações de probabilidade e bilhete de saída.',
    ],
    recompensa: 'Reconhecimento da dupla com o diagrama do caminho da resposta mais claro no Padlet.',
    material: [
      { tipo: 'Apostila', nome: 'Apostila do Módulo 1 (PDF oficial)', href: '/apostilas/modulo-1-fundamentos.pdf', nota: 'Tópico 5 — O passo a passo: o que acontece quando você digita.' },
      { tipo: 'Site', nome: 'Seção 5 — Os Embeddings (mapa de coordenadas)', href: '/modulo/1#embeddings-floresta', nota: 'Texto-base para revelar o conceito depois do agrupamento.' },
      { tipo: 'Site', nome: 'Seção 6 — Probabilidade e limites', href: '/modulo/1#alucinacoes', nota: 'Apoio para "a próxima palavra mais provável" (40–55 min).' },
      { tipo: 'Projetar', nome: 'Mapa das palavras (para projetar)', href: '/modulo/1/turma#embeddings', nota: 'Mesma atividade dos alunos; use para a revelação no telão.' },
      { tipo: 'Projetar', nome: 'Caminho da resposta animado (para projetar)', href: '/modulo/1/turma#pipeline', nota: 'Frase sobre a churamba do açaí em Breves passando pelos 5 passos.' },
    ],
    gabarito: [
      {
        titulo: 'Mapa das palavras — agrupamento esperado',
        itens: [
          'Água: rio, igarapé, furo',
          'Frutas: açaí, cupuaçu, bacuri',
          'Transporte: rabeta, barco, bicicleta',
          'Escola: escola, professor, aluno',
          'Outros agrupamentos bem justificados também valem: o ponto é perceber que "significado parecido = perto no mapa".',
        ],
      },
      {
        titulo: 'A próxima palavra mais provável',
        itens: [
          '"Breves fica localizada no arquipélago do…" → "Marajó" (muito provável), "Pará" (provável), "Japão" (muito improvável).',
          'Termos muito locais como "churamba" têm baixa frequência no treino — por isso a IA costuma errar ou inventar.',
        ],
      },
      {
        titulo: 'Os 5 passos, na ordem (diagrama do tldraw)',
        itens: [
          '1. Quebra em tokens — a frase é ralada em pedacinhos, como a mandioca.',
          '2. Vira números (embeddings) — cada token ganha um "endereço" no mapa da linguagem.',
          '3. Cálculo de padrões — compara com o que aprendeu e calcula o token mais provável.',
          '4. Palavra por palavra — escolhe o próximo token, depois o próximo.',
          '5. Resposta pronta — os tokens viram texto de novo na tela.',
        ],
      },
    ],
  },
  {
    id: 'encontro-3',
    numero: 3,
    titulo: 'Limites, pensamento crítico e uso ético',
    topicos: 'Tópicos 6 (Por que a IA erra? Alucinações e limites), 7 (A IA não pensa como gente — e tudo bem) e 8 (Uso ético e responsável: as regras de ouro)',
    objetivo:
      'O aluno reconhece quando uma IA pode alucinar (especialmente sobre dados locais de Breves e do Marajó), entende por que ela não "pensa" como um ser humano e aplica as 4 regras de ouro em situações reais.',
    duracao: 150,
    ferramentas: [
      'Mentimeter — guia visual, retomada, nuvem das alucinações, discussão e bilhete de saída (votação sob controle do professor)',
      'ChatGPT, Gemini, Claude ou DeepSeek — oficina da caça às alucinações (1 celular logado por dupla)',
      'Padlet — ficha da oficina, "arriscado × seguro" e "crie seu caso" (comentários ligados)',
      'Kahoot — quiz final único de fechamento (11 perguntas inéditas)',
      'Celulares/notebooks liberados nas oficinas',
    ],
    blocos: [
      {
        inicio: 0, fim: 10, titulo: 'Retomada ativa — o caminho da IA', ferramenta: 'Mentimeter',
        descricao: ['Pergunta rápida sobre o caminho da IA (slides 1–3) para reativar o Encontro 2 antes de entrar nos limites e erros.'],
        recursos: [mentiRecurso('Mentimeter do Encontro 3 (slides 1–3: abertura, roteiro e retomada)', 'e3')],
      },
      {
        inicio: 10, fim: 40, titulo: 'Caça às alucinações em Breves', ferramenta: 'IA + Padlet, em duplas (1 celular logado por dupla)',
        descricao: [
          'Dica de logística: garanta ao menos 1 celular já logado em uma IA por dupla (ou projete um teste coletivo inicial perguntando à IA "o que é churamba?" ou "qual a extensão exata do rio Parauaú em Breves?").',
          'Cada dupla testa na IA: (1) uma pergunta arriscada sobre Breves/Marajó (ex.: "qual o horário exato da balsa de Breves para Belém hoje?" ou "quantos habitantes tem o bairro Cidade Nova em Breves?"); (2) a versão segura equivalente; (3) uma pergunta hiperlocal própria tentando provocar alucinação. Verificam com busca rápida.',
          'Postam a ficha no Padlet ("E3 · Ficha: caça às alucinações") e respondem no Menti (slide 6): qual alucinação a dupla flagrou na oficina de agora?',
        ],
        recursos: [
          { nome: 'ChatGPT', ferramenta: 'IA', url: 'https://chat.openai.com' },
          { nome: 'Gemini', ferramenta: 'IA', url: 'https://gemini.google.com' },
          { nome: 'Claude', ferramenta: 'IA', url: 'https://claude.ai' },
          { nome: 'DeepSeek', ferramenta: 'IA', url: 'https://chat.deepseek.com' },
          { nome: 'Ficha da oficina (coluna do Padlet)', ferramenta: 'Padlet', url: PADLET.e23, coleta: COLETA_PADLET },
          mentiRecurso('Mentimeter do Encontro 3 (slides 4–6)', 'e3'),
        ],
      },
      {
        inicio: 40, fim: 55, titulo: 'Quando desconfiar mais', ferramenta: 'Site + Padlet + Mentimeter',
        descricao: [
          'Treino rápido no classificador "Arriscado × Seguro" da página da turma (com exemplos de Breves e do Marajó).',
          'No Padlet, colunas "E3 · Pergunta arriscada" e "E3 · Pergunta segura": cada dupla posta 1 exemplo novo em cada coluna, guiando-se pelas 4 categorias (números específicos, fatos recentes, assuntos muito locais, citações/referências). Feche votando no Menti (slide 8) qual categoria foi mais difícil.',
        ],
        recursos: [
          { nome: 'Classificador arriscado × seguro (página da turma)', ferramenta: 'Site', ancora: 'arriscado-seguro' },
          { nome: 'Padlet — colunas "Arriscada" e "Segura"', ferramenta: 'Padlet', url: PADLET.e23, coleta: COLETA_PADLET },
          mentiRecurso('Mentimeter do Encontro 3 (slides 7–8)', 'e3'),
        ],
      },
      {
        inicio: 55, fim: 65, titulo: 'Intervalo (10 minutos)', ferramenta: 'Pausa',
        descricao: ['Pausa de 10 minutos para manter a energia alta para a discussão ética, oficina de casos e quiz final.'],
      },
      {
        inicio: 65, fim: 80, titulo: 'A IA não pensa como gente', ferramenta: 'Discussão coletiva + Mentimeter',
        descricao: [
          'Leia em voz alta (slide 9): "A IA não é mais inteligente que você. Ela é mais rápida. A inteligência crítica continua sendo sua."',
          'Abra a discussão no Menti (slide 10): se a IA repete os padrões da internet — que tem conteúdo bom e ruim — o que pode aparecer nas respostas dela? Puxe o gancho de como o Marajó e a Amazônia às vezes aparecem de forma estereotipada.',
        ],
        recursos: [mentiRecurso('Mentimeter do Encontro 3 (slides 9–10)', 'e3')],
      },
      {
        inicio: 80, fim: 95, titulo: 'As 4 regras de ouro + casos rápidos ao vivo', ferramenta: 'Mentimeter (dinâmica oral)',
        descricao: [
          'Apresente as 4 regras de ouro (slide 11): confira sempre, assuma a autoria, proteja seus dados, respeite as pessoas.',
          'Em vez de abrir um segundo Kahoot (evitando fadiga de PIN duas vezes), conduza 5 casos rápidos do dia a dia em dinâmica corporal (polegar para cima = responsável / polegar para baixo = não responsável), debatendo o porquê em 1 minuto cada. (Se quiser usar como atividade extra, o Kahoot "Casos do dia a dia" continua pronto nos links abaixo.)',
        ],
        recursos: [mentiRecurso('Mentimeter do Encontro 3 (slide 11: regras de ouro)', 'e3')],
      },
      {
        inicio: 95, fim: 120, titulo: 'Oficina de síntese — crie seu próprio caso', ferramenta: 'Padlet (comentários ligados)',
        descricao: [
          'Cada dupla inventa 1 situação nova de uso da IA em Breves (na escola, no trabalho ou no WhatsApp da família), sem revelar se é certa ou errada, e posta na coluna "E3 · Crie seu caso" do Padlet.',
          'Trocam com outra dupla, que comenta o post classificando como certo/errado e justificando com qual das 4 regras de ouro se aplica.',
        ],
        recursos: [
          { nome: 'Padlet — coluna "E3 · Crie seu caso" (comentários ligados)', ferramenta: 'Padlet', url: PADLET.e23, coleta: COLETA_PADLET },
          mentiRecurso('Mentimeter do Encontro 3 (slide 12: instruções)', 'e3'),
        ],
      },
      {
        inicio: 120, fim: 140, titulo: 'Quiz final do Módulo 1 (20 min)', ferramenta: 'Kahoot',
        descricao: [
          'Clímax único da aula: Quiz de 11 perguntas inéditas de aplicação (alucinações locais, links inventados, pedidos seguros, autoria honesta, imagem falsa viralizando em Breves, dados pessoais de colegas). Tempo realista de 20 min para entrar, jogar e comentar.',
        ],
        recursos: [kahootRecurso('Kahoot "Quiz final"', KAHOOT.e3final), mentiRecurso('Mentimeter do Encontro 3 (slide 13: chamada do quiz)', 'e3')],
      },
      {
        inicio: 140, fim: 145, titulo: 'Bilhete de saída', ferramenta: 'Mentimeter',
        descricao: ['Ranking da regra de ouro mais difícil, autoavaliação de 1 a 5 e "qual descoberta você vai contar em casa?" (slides 14–16).'],
        recursos: [mentiRecurso('Mentimeter do Encontro 3 (slides 14–16)', 'e3')],
      },
      {
        inicio: 145, fim: 150, titulo: 'Encerramento + missão para a próxima aula', ferramenta: 'Mentimeter',
        descricao: [
          'Repasse a missão (slide 17): abrir um assistente de IA em casa, pedir para explicar o que é um token para um estudante do ensino médio, testar uma alucinação perguntando algo sobre Breves ou o Marajó (ou sobre "churamba"!) e trazer a descoberta para compartilhar no Módulo 2.',
        ],
        recursos: [mentiRecurso('Mentimeter do Encontro 3 (slide 17: missão)', 'e3')],
      },
    ],
    registro: [
      'Padlet: ficha da caça às alucinações, exemplos arriscados/seguros e o caso criado por dupla, com os comentários de quem julgou.',
      'Kahoot: notas do quiz final no relatório do jogo.',
      'Mentimeter: retomada, nuvem das alucinações, discussão, ranking e autoavaliação.',
    ],
    recompensa: 'Reconhecimento da dupla que flagrou a alucinação mais convincente sobre Breves ou o Marajó.',
    material: [
      { tipo: 'Offline', nome: 'Plano B — aula completa sem internet (arquivo único)', href: '/modulo/1/plano-b/encontro-3-offline.html', nota: 'Para laboratório sem rede: plano do professor, laboratório da turma e modo projeção. Fica no computador do professor: traz os gabaritos.' },
      { tipo: 'Offline', nome: 'Plano B — versão da turma (sem gabaritos)', href: '/modulo/1/plano-b/encontro-3-turma.html', nota: 'Esta é a cópia que vai para os computadores dos alunos: só laboratório e projeção. Salve (Ctrl+S) e copie com pendrive.' },
      { tipo: 'Apostila', nome: 'Apostila do Módulo 1 (PDF oficial)', href: '/apostilas/modulo-1-fundamentos.pdf', nota: 'Tópicos 6 a 8 — alucinações, a IA não pensa como gente e as 4 regras de ouro.' },
      { tipo: 'Site', nome: 'Seção 6 — Alucinações e limites', href: '/modulo/1#alucinacoes', nota: 'Base para a caça às alucinações e o arriscado × seguro.' },
      { tipo: 'Site', nome: 'Seção 7 — A IA não pensa como gente', href: '/modulo/1#ia-nao-pensa', nota: 'Apoio para a discussão dos 65–80 min.' },
      { tipo: 'Site', nome: 'Seção 8 — As 4 regras de ouro', href: '/modulo/1#regras-de-ouro', nota: 'Texto-base para a dinâmica de casos e oficina.' },
      { tipo: 'Projetar', nome: 'Arriscado × seguro (para projetar)', href: '/modulo/1/turma#arriscado-seguro', nota: 'Treine com a turma antes de postarem no Padlet.' },
    ],
    gabarito: [
      {
        titulo: 'Quando desconfiar mais — as 4 categorias de risco',
        itens: [
          'Números específicos (ex.: quantos habitantes tem o bairro Cidade Nova em Breves exatamente?)',
          'Fatos recentes (ex.: qual o horário da balsa de Breves para Belém hoje?)',
          'Assuntos muito locais (ex.: o que é "churamba" ou horário do posto de saúde da minha rua em Breves)',
          'Citações e referências (ex.: qual livro e qual página — a IA às vezes inventa títulos e links)',
          'Perguntas seguras pedem conceitos e explicações gerais — mesmo assim, confira.',
        ],
      },
      {
        titulo: 'As 4 regras de ouro (para a dinâmica oral e correção dos casos)',
        itens: [
          'Confira sempre: a IA erra e alucina; nunca entregue um trabalho ou tome decisão importante sem conferir em fontes oficiais.',
          'Assuma a autoria com honestidade: usar a IA para aprender é ótimo; copiar e colar sem entender é desonesto.',
          'Proteja seus dados pessoais: nunca compartilhe senhas, CPF, endereço ou dados de terceiros.',
          'Respeite as pessoas e sua comunidade: não use a IA para difamar, enganar, desinformar ou reforçar preconceitos.',
        ],
      },
      {
        titulo: '5 casos rápidos para a dinâmica oral (80–95 min)',
        itens: [
          '1. Pedir à IA para explicar uma matéria de biologia que você não entendeu → Responsável (você está aprendendo).',
          '2. Copiar uma redação inteira da IA e entregar com seu nome → Não responsável (Regra 2: autoria).',
          '3. Colocar o CPF de um parente para "testar" a IA → Não responsável (Regra 3: dados pessoais).',
          '4. Criar um áudio falso de um colega de turma dizendo algo que ele não falou → Não responsável (Regra 4: respeito).',
          '5. A IA citou uma lei municipal de Breves; você confere no site oficial da prefeitura antes de usar → Responsável (Regra 1: confira sempre).',
        ],
      },
      {
        titulo: 'Frase-síntese do encontro',
        itens: ['“A IA não é mais inteligente que você. Ela é mais rápida. A inteligência crítica continua sendo sua.”'],
      },
    ],
  },
];

/** Palavras do mapa de embeddings (Encontro 2 — contexto Breves / Marajó). */
export const PALAVRAS_EMBEDDING = [
  'rio', 'igarapé', 'furo',
  'açaí', 'cupuaçu', 'bacuri',
  'rabeta', 'barco', 'bicicleta',
  'escola', 'professor', 'aluno',
];
export const GRUPOS_REFERENCIA: Record<string, string[]> = {
  'Água': ['rio', 'igarapé', 'furo'],
  'Frutas': ['açaí', 'cupuaçu', 'bacuri'],
  'Transporte': ['rabeta', 'barco', 'bicicleta'],
  'Escola': ['escola', 'professor', 'aluno'],
};

/** Pipeline do material (Encontro 2). */
export const PIPELINE = [
  { titulo: 'Quebra em tokens', texto: 'A frase é ralada em pedacinhos, como a mandioca.' },
  { titulo: 'Vira números (embeddings)', texto: 'Cada token recebe seu "endereço" numérico no mapa da linguagem.' },
  { titulo: 'Cálculo de padrões', texto: 'A IA compara com os padrões que aprendeu e calcula o token mais provável.' },
  { titulo: 'Palavra por palavra', texto: 'Escolhe o próximo token, depois o próximo, montando a resposta aos poucos.' },
  { titulo: 'Resposta pronta', texto: 'Os tokens viram texto de novo e aparecem na sua tela.' },
];

/** Classificador "Arriscado x Seguro" (Encontro 3 — contexto Breves / Marajó). */
export const CATEGORIAS_RISCO = ['Números específicos', 'Fatos recentes', 'Assuntos muito locais', 'Citações e referências'];
export const PERGUNTAS_RISCO: { texto: string; arriscada: boolean; porque: string }[] = [
  { texto: 'Quantos habitantes tem o bairro Cidade Nova em Breves exatamente?', arriscada: true, porque: 'Número específico e assunto muito local.' },
  { texto: 'Explique quais fatores influenciam o crescimento de uma cidade ribeirinha.', arriscada: false, porque: 'Pede conceitos e explicação, não um dado exato.' },
  { texto: 'Qual livro do autor X fala sobre a história de Breves? Me dê a página.', arriscada: true, porque: 'Citações e referências: a IA às vezes inventa livros e páginas.' },
  { texto: 'O que é uma alucinação de IA? Explique com um exemplo.', arriscada: false, porque: 'Conceito geral, bem documentado.' },
  { texto: 'Qual é o horário exato da balsa de Breves para Belém hoje à noite?', arriscada: true, porque: 'Fato recente e muito local: pode ter mudado e a IA não sabe em tempo real.' },
  { texto: 'Como funciona o ciclo das marés nos rios do Marajó?', arriscada: false, porque: 'Explicação de um fenômeno conhecido; ainda assim, confira.' },
  { texto: 'Qual é o horário exato do posto de saúde da minha rua em Breves?', arriscada: true, porque: 'Assunto muito local e dado específico — confira na fonte oficial.' },
  { texto: 'Me dê dicas para organizar meus estudos para o ENEM.', arriscada: false, porque: 'Pede ideias gerais, não fatos exatos.' },
];

/** Somente os encontros liberados (ver ENCONTROS_LIBERADOS). */
export const ENCONTROS_VISIVEIS = ENCONTROS.filter((e) => encontroLiberado(e.numero));
