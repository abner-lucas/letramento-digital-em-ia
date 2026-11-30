'use client';

import { useState } from 'react';
import { Copy, Check, Sparkles, Shield, RotateCcw, HelpCircle } from 'lucide-react';
import { PACIF_EXPLAINED } from '@/data/courseData';

const PRESETS = [
  {
    name: "Desafio da Cabanagem (História do Pará)",
    papel: "Você é um professor paraense de história apaixonado pelas lutas sociais da Amazônia.",
    acao: "Explique as causas, o desenrolar e o significado histórico da Revolta da Cabanagem de 1835.",
    contexto: "Para estudantes do 1º ano do ensino médio público de Belém que estão preparando um seminário escolar.",
    instrucoes: "Destaque o protagonismo dos ribeirinhos, indígenas e negros escravizados. Não use termos acadêmicos difíceis sem explicar. Jamais trate os revoltosos como arruaceiros.",
    formato: "Em 3 partes numeradas: (1) O que provocou a revolta, (2) Quem lutou e (3) Por que essa memória importa para o nosso povo hoje. Máximo de 20 linhas."
  },
  {
    name: "Guia Saúde Guamá (Acesso a UBS)",
    papel: "Você é o 'Guia Saúde Guamá', assistente informativo comunitário criado por estudantes para a comunidade.",
    acao: "Informe os horários de funcionamento, endereços e documentos obrigatórios para atendimento na Unidade Básica de Saúde.",
    contexto: "Para moradores que trabalham cedo e precisam saber se o posto abre no sábado antes de gastar passagens de ônibus.",
    instrucoes: "NUNCA invente horários. Se houver menção a dor no peito, falta de ar ou desmaio, ignore a pergunta de horário e acione imediatamente o SAMU 192 ou UPA mais próxima.",
    formato: "Resposta em até 4 linhas diretas, com a data da conferência dos dados. Termine oferecendo opções 1, 2 e 3."
  },
  {
    name: "Professor de Matemática do IFPA (Equações)",
    papel: "Você é um professor de matemática paciente e didático do IFPA.",
    acao: "Explique como resolver uma equação de 1º grau passo a passo.",
    contexto: "Para um estudante do bairro da Terra Firme que tem bloqueio com matemática e vai prestar o processo seletivo.",
    instrucoes: "Use a metáfora de uma balança de dois pratos da feira do Ver-o-Peso para explicar o isolamento do 'x'. Não pule nenhuma etapa do cálculo.",
    formato: "Exemplo prático resolvido em 3 passos numerados, com linguagem encorajadora e sem fórmulas complicadas."
  },
  {
    name: "Chef da Culinária Paraense (Sabores Tradicionais)",
    papel: "Você é um mestre cuca paraense com 30 anos de experiência nos mercados de Belém.",
    acao: "Explique o processo de fermentação e cozimento da maniva até virar maniçoba.",
    contexto: "Para uma pessoa que nunca visitou o Pará e tem curiosidade sobre a segurança e os segredos desse prato ancestral.",
    instrucoes: "Destaque os 7 dias de fervura obrigatórios para eliminar o ácido cianídrico. Trate o processo como ciência milenar indígena e não apenas folclore.",
    formato: "Linha do tempo dos 7 dias em tópicos breves, seguida de 2 dicas de tempero autêntico."
  }
];

export default function PacifBuilder() {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [papel, setPapel] = useState(PRESETS[0].papel);
  const [acao, setAcao] = useState(PRESETS[0].acao);
  const [contexto, setContexto] = useState(PRESETS[0].contexto);
  const [instrucoes, setInstrucoes] = useState(PRESETS[0].instrucoes);
  const [formato, setFormato] = useState(PRESETS[0].formato);
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (index: number) => {
    setSelectedPresetIndex(index);
    setPapel(PRESETS[index].papel);
    setAcao(PRESETS[index].acao);
    setContexto(PRESETS[index].contexto);
    setInstrucoes(PRESETS[index].instrucoes);
    setFormato(PRESETS[index].formato);
  };

  const handleReset = () => {
    handleSelectPreset(0);
  };

  const generatedPrompt = `[PAPEL]
${papel}

[AÇÃO]
${acao}

[CONTEXTO]
${contexto}

[INSTRUÇÕES]
${instrucoes}

[FORMATO]
${formato}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cartao rounded-xl border border-linha shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-linha palco grao bg-fundo text-tinta">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-destaque uppercase tracking-wider mb-1">
              <Shield className="w-4 h-4" />
              <span>Metodologia Oficial do Curso</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-tinta">
              Laboratório Interativo da Matriz PACIF
            </h3>
            <p className="text-sm text-tinta-2 mt-1">
              Monte comandos inquebráveis combinando os 5 blocos: Papel, Ação, Contexto, Instruções e Formato.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="px-3.5 py-2 text-sm text-tinta-2 hover:text-tinta palco bg-painel hover:bg-cartao-2 rounded-md transition-colors flex items-center gap-1.5"
            title="Restaurar padrão"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Redefinir</span>
          </button>
        </div>

        {/* Preset Selector */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-tinta-3 mr-2 font-medium">Modelos Prontos do Curso:</span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button" aria-pressed={selectedPresetIndex === idx} onClick={() => handleSelectPreset(idx)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm rounded-md font-medium transition-colors ${
                selectedPresetIndex === idx
                  ? 'bg-tucupi text-sobre-destaque font-semibold shadow-xs'
                  : 'palco bg-painel text-tinta-2 hover:bg-cartao-2'
              }`}
            >
              {p.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-linha">
        {/* Left Side: 5 Blocks Configuration */}
        <div className="lg:col-span-7 p-6 space-y-5 bg-painel/50">
          <div className="flex items-center justify-between text-xs text-tinta-3 mb-2">
            <span className="font-semibold text-tinta uppercase tracking-wide">
              Configuração dos Elementos PACIF
            </span>
            <span>Edite os campos para calibrar a saída</span>
          </div>

          {/* [P] Papel */}
          <div className="p-4 bg-cartao rounded-lg border border-linha shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="pacif-papel" className="text-sm font-bold text-destaque flex items-center gap-1.5">
                <span className="w-6 h-6 rounded bg-destaque/15 text-destaque flex items-center justify-center font-mono text-xs">P</span>
                <span>[P] Papel — Quem a IA deve ser?</span>
              </label>
              <span className="text-xs text-tinta-3">Atribuição de persona / profissão</span>
            </div>
            <textarea
              id="pacif-papel"
              value={papel}
              onChange={(e) => setPapel(e.target.value)}
              rows={2}
              className="w-full text-sm text-tinta bg-painel/50 border border-linha rounded-md p-2.5 focus:bg-cartao focus:outline-none focus:ring-1 focus:ring-destaque"
              placeholder="Ex: Você é um professor paraense..."
            />
          </div>

          {/* [A] Ação */}
          <div className="p-4 bg-cartao rounded-lg border border-linha shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="pacif-acao" className="text-sm font-bold text-blue-800 dark:text-blue-200 flex items-center gap-1.5">
                <span className="w-6 h-6 rounded bg-blue-500/15 text-blue-800 dark:text-blue-200 flex items-center justify-center font-mono text-xs">A</span>
                <span>[A] Ação — O que ela deve fazer?</span>
              </label>
              <span className="text-xs text-tinta-3">Verbo central e tarefa</span>
            </div>
            <textarea
              id="pacif-acao"
              value={acao}
              onChange={(e) => setAcao(e.target.value)}
              rows={2}
              className="w-full text-sm text-tinta bg-painel/50 border border-linha rounded-md p-2.5 focus:bg-cartao focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Ex: Explique as causas da revolta..."
            />
          </div>

          {/* [C] Contexto */}
          <div className="p-4 bg-cartao rounded-lg border border-linha shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="pacif-contexto" className="text-sm font-bold text-indigo-800 dark:text-indigo-200 flex items-center gap-1.5">
                <span className="w-6 h-6 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 flex items-center justify-center font-mono text-xs">C</span>
                <span>[C] Contexto — Qual o cenário e o público?</span>
              </label>
              <span className="text-xs text-tinta-3">Público-alvo e localização</span>
            </div>
            <textarea
              id="pacif-contexto"
              value={contexto}
              onChange={(e) => setContexto(e.target.value)}
              rows={2}
              className="w-full text-sm text-tinta bg-painel/50 border border-linha rounded-md p-2.5 focus:bg-cartao focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Ex: Para alunos do ensino médio de Belém..."
            />
          </div>

          {/* [I] Instruções */}
          <div className="p-4 bg-cartao rounded-lg border border-linha shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="pacif-instrucoes" className="text-sm font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
                <span className="w-6 h-6 rounded bg-amber-500/15 text-amber-800 dark:text-amber-200 flex items-center justify-center font-mono text-xs">I</span>
                <span>[I] Instruções — Regras restritivas e limites</span>
              </label>
              <span className="text-xs text-tinta-3">O que é proibido / obrigatório</span>
            </div>
            <textarea
              id="pacif-instrucoes"
              value={instrucoes}
              onChange={(e) => setInstrucoes(e.target.value)}
              rows={2}
              className="w-full text-sm text-tinta bg-painel/50 border border-linha rounded-md p-2.5 focus:bg-cartao focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="Ex: Não use termos acadêmicos sem explicar..."
            />
          </div>

          {/* [F] Formato */}
          <div className="p-4 bg-cartao rounded-lg border border-linha shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="pacif-formato" className="text-sm font-bold text-purple-800 dark:text-purple-200 flex items-center gap-1.5">
                <span className="w-6 h-6 rounded bg-purple-500/15 text-purple-800 dark:text-purple-200 flex items-center justify-center font-mono text-xs">F</span>
                <span>[F] Formato — A embalagem visual da resposta</span>
              </label>
              <span className="text-xs text-tinta-3">Tópicos, linhas, tabela</span>
            </div>
            <textarea
              id="pacif-formato"
              value={formato}
              onChange={(e) => setFormato(e.target.value)}
              rows={2}
              className="w-full text-sm text-tinta bg-painel/50 border border-linha rounded-md p-2.5 focus:bg-cartao focus:outline-none focus:ring-1 focus:ring-purple-500"
              placeholder="Ex: Em 3 partes numeradas..."
            />
          </div>
        </div>

        {/* Right Side: Generated Blinded Super-Prompt */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-cartao">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-tinta">
                <Sparkles className="w-4 h-4 text-destaque" />
                <span>Super-Prompt Blindado Gerado</span>
              </div>
              <button
                onClick={handleCopy}
                className="px-3.5 py-1.5 text-xs sm:text-sm font-medium bg-destaque/10 text-destaque hover:bg-destaque/15 border border-destaque/25 rounded-md transition-colors flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-destaque" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado!' : 'Copiar Comando'}</span>
              </button>
            </div>

            {/* Prompt preview container */}
            <div className="p-4 palco grao bg-fundo text-tinta rounded-lg border border-linha font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap max-h-[380px] overflow-y-auto">
              {generatedPrompt}
            </div>

            {/* Pedagogical Note from Slide 14 */}
            <div className="mt-4 p-4 bg-destaque/10 border border-destaque/25 rounded-lg text-sm text-tinta">
              <span className="font-semibold block mb-1">Por que este comando é blindado?</span>
              <p className="text-tinta-2 leading-relaxed">
                A blindagem estrutural da Matriz PACIF fecha as brechas estatísticas do modelo de linguagem. Ao preencher os 5 blocos, você reduz o risco de respostas vagas e alucinações a quase zero.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-linha-suave flex items-center justify-between text-xs sm:text-sm text-tinta-3">
            <span>Pronto para colar em qualquer IA gratuita</span>
            <span className="font-mono tabular-nums">5 de 5 Blocos Ativos</span>
          </div>
        </div>
      </div>
    </div>
  );
}
