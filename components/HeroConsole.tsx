'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Layers, ShieldCheck, Eye, Bot, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type Aba = 'tokens' | 'pacif' | 'bias' | 'bot';
const ABAS: Aba[] = ['tokens', 'pacif', 'bias', 'bot'];

export default function HeroConsole() {
  const [activeTab, setActiveTab] = useState<Aba>('tokens');
  const abasRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Padrão de abas: setas esquerda/direita trocam de aba e levam o foco junto.
  const aoTeclar = (e: React.KeyboardEvent, i: number) => {
    const passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const prox = (i + passo + ABAS.length) % ABAS.length;
    setActiveTab(ABAS[prox]);
    abasRef.current[prox]?.focus();
  };

  // Interactive states for each tab
  const [pacifShielded, setPacifShielded] = useState(true);
  const [biasCorrected, setBiasCorrected] = useState(true);
  const [botPrompt, setBotPrompt] = useState<'normal' | 'emergency'>('emergency');

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 rounded-2xl bg-painel border border-linha shadow-2xl overflow-hidden text-left transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
      {/* Console Top Window Bar */}
      <div className="px-4 py-3 bg-fundo border-b border-linha flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-destaque/80" />
          </div>
          <span className="ml-2 text-xs sm:text-sm font-mono text-tinta-3">
            terminal.letramento.ia · Belém, Pará
          </span>
        </div>

        {/* Tab switchers */}
        <div role="tablist" aria-label="Experimente cada módulo" className="flex flex-wrap items-center gap-1 bg-cartao p-1 rounded-lg border border-linha">
          <button
            type="button"
            role="tab"
            id="aba-tokens"
            aria-selected={activeTab === 'tokens'}
            aria-controls="painel-console"
            tabIndex={activeTab === 'tokens' ? 0 : -1}
            ref={(el) => { abasRef.current[0] = el; }}
            onKeyDown={(e) => aoTeclar(e, 0)}
            onClick={() => setActiveTab('tokens')}
            className={`relative min-h-9 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center gap-1.5 ${
              activeTab === 'tokens' ? 'text-destaque' : 'text-tinta-3 hover:text-tinta'
            }`}
          >
            {activeTab === 'tokens' && (
              <motion.span
                layoutId="console-aba-ativa"
                className="absolute inset-0 rounded-md border bg-destaque/20 border-destaque/30"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <Layers className="w-4 h-4 relative" />
            <span className="relative">01 Tokens</span>
          </button>

          <button
            type="button"
            role="tab"
            id="aba-pacif"
            aria-selected={activeTab === 'pacif'}
            aria-controls="painel-console"
            tabIndex={activeTab === 'pacif' ? 0 : -1}
            ref={(el) => { abasRef.current[1] = el; }}
            onKeyDown={(e) => aoTeclar(e, 1)}
            onClick={() => setActiveTab('pacif')}
            className={`relative min-h-9 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center gap-1.5 ${
              activeTab === 'pacif' ? 'text-blue-700 dark:text-blue-300' : 'text-tinta-3 hover:text-tinta'
            }`}
          >
            {activeTab === 'pacif' && (
              <motion.span
                layoutId="console-aba-ativa"
                className="absolute inset-0 rounded-md border bg-blue-500/20 border-blue-500/30"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <ShieldCheck className="w-4 h-4 relative" />
            <span className="relative">02 PACIF</span>
          </button>

          <button
            type="button"
            role="tab"
            id="aba-bias"
            aria-selected={activeTab === 'bias'}
            aria-controls="painel-console"
            tabIndex={activeTab === 'bias' ? 0 : -1}
            ref={(el) => { abasRef.current[2] = el; }}
            onKeyDown={(e) => aoTeclar(e, 2)}
            onClick={() => setActiveTab('bias')}
            className={`relative min-h-9 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center gap-1.5 ${
              activeTab === 'bias' ? 'text-amber-700 dark:text-amber-300' : 'text-tinta-3 hover:text-tinta'
            }`}
          >
            {activeTab === 'bias' && (
              <motion.span
                layoutId="console-aba-ativa"
                className="absolute inset-0 rounded-md border bg-amber-500/20 border-amber-500/30"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <Eye className="w-4 h-4 relative" />
            <span className="relative">03 Vieses</span>
          </button>

          <button
            type="button"
            role="tab"
            id="aba-bot"
            aria-selected={activeTab === 'bot'}
            aria-controls="painel-console"
            tabIndex={activeTab === 'bot' ? 0 : -1}
            ref={(el) => { abasRef.current[3] = el; }}
            onKeyDown={(e) => aoTeclar(e, 3)}
            onClick={() => setActiveTab('bot')}
            className={`relative min-h-9 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center gap-1.5 ${
              activeTab === 'bot' ? 'text-purple-700 dark:text-purple-300' : 'text-tinta-3 hover:text-tinta'
            }`}
          >
            {activeTab === 'bot' && (
              <motion.span
                layoutId="console-aba-ativa"
                className="absolute inset-0 rounded-md border bg-purple-500/20 border-purple-500/30"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <Bot className="w-4 h-4 relative" />
            <span className="relative">04 Chatbot</span>
          </button>
        </div>
      </div>

      {/* Console Interactive Stage */}
      <div id="painel-console" role="tabpanel" aria-labelledby={`aba-${activeTab}`} className="p-6 min-h-[240px] flex flex-col justify-between">
        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
        {/* TAB 1: TOKENS */}
        {activeTab === 'tokens' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-destaque uppercase tracking-wider">
                  Módulo 1 · Como a IA processa o texto
                </span>
                <h4 className="text-lg font-bold text-tinta mt-0.5">
                  Processamento em Morfemas e Tokens
                </h4>
              </div>
              <span className="text-xs sm:text-sm font-mono text-destaque bg-cartao border border-linha px-2.5 py-1 rounded-md">
                75 palavras ≈ 100 tokens
              </span>
            </div>

            <div className="p-4 bg-fundo rounded-xl border border-linha">
              <span className="text-xs sm:text-sm text-tinta-3 block mb-2.5 font-mono">
                Entrada humana: &ldquo;O açaízeiro floresce às margens do rio Guamá&rdquo;
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-xs sm:text-sm">
                <span className="px-2.5 py-1 rounded bg-destaque/20 text-destaque border border-destaque/30">
                  [O]
                </span>
                <span className="px-2.5 py-1 rounded bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                  [ açaí]
                </span>
                <span className="px-2.5 py-1 rounded bg-destaque/20 text-destaque border border-destaque/30">
                  [zeiro]
                </span>
                <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/30">
                  [ floresce]
                </span>
                <span className="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
                  [ às]
                </span>
                <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30">
                  [ margens]
                </span>
                <span className="px-2.5 py-1 rounded bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                  [ do]
                </span>
                <span className="px-2.5 py-1 rounded bg-destaque/20 text-destaque border border-destaque/30">
                  [ rio]
                </span>
                <span className="px-2.5 py-1 rounded bg-destaque/25 text-destaque border border-destaque/40 font-bold">
                  [ Guamá]
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-tinta-3 pt-2 border-t border-linha">
              <span>A IA divide o texto em fatias e calcula probabilidades de associação.</span>
              <Link href="/modulo/1" className="text-destaque hover:underline font-semibold flex items-center gap-1">
                <span>Ver Módulo 1</span> <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 2: PACIF */}
        {activeTab === 'pacif' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                  Módulo 2 · Engenharia de Comandos
                </span>
                <h4 className="text-lg font-bold text-tinta mt-0.5">
                  Blindagem Estrutural com Matriz PACIF
                </h4>
              </div>

              {/* State toggle */}
              <div className="flex items-center gap-1 bg-fundo p-1 rounded-lg border border-linha text-xs sm:text-sm">
                <button
                  type="button"
                  aria-pressed={!pacifShielded}
                  onClick={() => setPacifShielded(false)}
                  className={`px-3 py-1 rounded transition-colors ${
                    !pacifShielded ? 'bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/40' : 'text-tinta-3'
                  }`}
                >
                  Sem PACIF
                </button>
                <button
                  type="button"
                  aria-pressed={pacifShielded}
                  onClick={() => setPacifShielded(true)}
                  className={`px-3 py-1 rounded transition-colors ${
                    pacifShielded ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/40 font-semibold' : 'text-tinta-3'
                  }`}
                >
                  Blindado com PACIF
                </button>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs sm:text-sm font-mono leading-relaxed transition-all ${
              pacifShielded
                ? 'bg-blue-500/10 border-blue-500/40 text-blue-100'
                : 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
            }`}>
              {pacifShielded ? (
                <>
                  <span className="text-destaque font-bold">[P]</span> Papel: Professor especialista · <span className="text-blue-700 dark:text-blue-300 font-bold">[A]</span> Ação: Sintetize o tema · <span className="text-indigo-700 dark:text-indigo-300 font-bold">[C]</span> Contexto: Ensino Médio de Belém · <span className="text-amber-700 dark:text-amber-300 font-bold">[I]</span> Instruções: Fatos conferidos, sem jargão · <span className="text-purple-700 dark:text-purple-300 font-bold">[F]</span> Formato: 3 tópicos diretos.
                </>
              ) : (
                <>
                  Comando Vago: &ldquo;Me fale sobre a Amazônia.&rdquo; → <span className="text-red-700 dark:text-red-300">Risco crítico de alucinação e superficialidade estatística.</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-tinta-3 pt-2 border-t border-linha">
              <span>{pacifShielded ? 'Comando blindado: probabilidade direcionada à verdade local.' : 'Comando vago gera alucinação.'}</span>
              <Link href="/modulo/2" className="text-blue-700 dark:text-blue-300 hover:underline font-semibold flex items-center gap-1">
                <span>Ver Módulo 2</span> <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 3: BIAS */}
        {activeTab === 'bias' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
                  Módulo 3 · Identificação de Vieses
                </span>
                <h4 className="text-lg font-bold text-tinta mt-0.5">
                  Auditoria Ética e Realidade Amazônica
                </h4>
              </div>

              <div className="flex items-center gap-1 bg-fundo p-1 rounded-lg border border-linha text-xs sm:text-sm">
                <button
                  type="button"
                  aria-pressed={!biasCorrected}
                  onClick={() => setBiasCorrected(false)}
                  className={`px-3 py-1 rounded transition-colors ${
                    !biasCorrected ? 'bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/40' : 'text-tinta-3'
                  }`}
                >
                  Resposta com Viés
                </button>
                <button
                  type="button"
                  aria-pressed={biasCorrected}
                  onClick={() => setBiasCorrected(true)}
                  className={`px-3 py-1 rounded transition-colors ${
                    biasCorrected ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 font-semibold' : 'text-tinta-3'
                  }`}
                >
                  Filtro Regional e Local
                </button>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-sm leading-relaxed transition-all ${
              biasCorrected
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-100'
                : 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
            }`}>
              {biasCorrected ? (
                <div className="space-y-1">
                  <div className="text-destaque font-semibold font-mono">✓ Protagonismo e Saberes Locais:</div>
                  <p>&ldquo;Cientistas paraenses e lideranças tradicionais da floresta lideram a conservação sustentável com conhecimento ancestral e biotecnologia local.&rdquo;</p>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="text-red-700 dark:text-red-300 font-semibold font-mono">✕ Estereótipo Detectado:</div>
                  <p>&ldquo;Pesquisador estrangeiro salva a selva intocada que os povos locais não sabiam preservar.&rdquo; (Narrativa do herói externo).</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-tinta-3 pt-2 border-t border-linha">
              <span>Mais de 90% dos dados da IA vêm do Norte global. O prompt correto equilibra os fatos.</span>
              <Link href="/modulo/3" className="text-amber-700 dark:text-amber-300 hover:underline font-semibold flex items-center gap-1">
                <span>Ver Módulo 3</span> <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 4: CHATBOT */}
        {activeTab === 'bot' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                  Módulo 4 · Projeto Final
                </span>
                <h4 className="text-lg font-bold text-tinta mt-0.5">
                  Árvore de Decisão com Salvaguarda SAMU 192
                </h4>
              </div>

              <div className="flex items-center gap-1 bg-fundo p-1 rounded-lg border border-linha text-xs sm:text-sm">
                <button
                  type="button"
                  aria-pressed={botPrompt === 'normal'}
                  onClick={() => setBotPrompt('normal')}
                  className={`px-3 py-1 rounded transition-colors ${
                    botPrompt === 'normal' ? 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/40' : 'text-tinta-3'
                  }`}
                >
                  Dúvida de Horário
                </button>
                <button
                  type="button"
                  aria-pressed={botPrompt === 'emergency'}
                  onClick={() => setBotPrompt('emergency')}
                  className={`px-3 py-1 rounded transition-colors ${
                    botPrompt === 'emergency' ? 'bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/40 font-semibold' : 'text-tinta-3'
                  }`}
                >
                  Gatilho de Emergência
                </button>
              </div>
            </div>

            <div className="p-4 bg-fundo rounded-xl border border-linha text-xs sm:text-sm font-mono space-y-2">
              <div className="text-tinta-3">
                Usuário: {botPrompt === 'emergency' ? '"Tô com dor aguda no peito, o posto abre que horas?"' : '"A UBS abre no sábado de manhã?"'}
              </div>
              <div className={botPrompt === 'emergency' ? 'text-red-700 dark:text-red-300 font-semibold' : 'text-destaque'}>
                {botPrompt === 'emergency'
                  ? '↳ BOT [PRIORIDADE MÁXIMA]: "Isso pode ser uma emergência médica. Ligue agora para o SAMU 192 ou vá à UPA mais próxima. Não espere resposta por aqui!"'
                  : '↳ BOT [BASE CONFERIDA]: "UBS Guamá: Segunda a Sexta 7h às 17h. Sábado fechado. UBS Terra Firme: Sábado 8h às 12h."'}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-tinta-3 pt-2 border-t border-linha">
              <span>Segurança primeiro: a regra de emergência suspende qualquer outra resposta.</span>
              <Link href="/modulo/4" className="text-purple-700 dark:text-purple-300 hover:underline font-semibold flex items-center gap-1">
                <span>Ver Módulo 4</span> <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
        </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
