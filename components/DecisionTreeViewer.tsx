'use client';

import { useState } from 'react';
import { GitBranch, AlertOctagon, CheckSquare, Square, Shield, ArrowRight, CornerDownRight } from 'lucide-react';

const CHECKLIST_ITEMS = [
  "O bot se identifica como automático logo na primeira mensagem de boas-vindas.",
  "Toda informação factual tem fonte conferida e data de conferência explícita (ex: 03/2026).",
  "Existe uma frase de recuo pronta para quando o bot não souber o dado solicitado.",
  "O bot nunca pede dados pessoais (CPF, senhas, prontuários) e alerta se o usuário enviar.",
  "Os temas de emergência médica (SAMU 192, UPA) têm prioridade absoluta sobre qualquer outra resposta.",
  "As respostas foram checadas com o roteiro de caça a vieses culturais e regionais.",
  "O bot não promete o que não pode cumprir (ex: não promete agendar consultas se não tem sistema integrado).",
  "Há sempre uma saída ou contato humano indicado (Disque Saúde 136) para evitar becos sem saída."
];

export default function DecisionTreeViewer() {
  const [activeBranch, setActiveBranch] = useState<'all' | '1' | '2' | '3' | '4' | '5'>('all');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    4: true
  });

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedChecks = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Visual Tree */}
      <div className="bg-cartao rounded-xl border border-linha shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-linha palco grao bg-fundo text-tinta flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-destaque uppercase tracking-wider mb-1">
              <GitBranch className="w-4 h-4" />
              <span>O Igarapé e seus Furos</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold font-display text-tinta">
              Árvore de Decisão Lógica: &ldquo;Guia Saúde Guamá&rdquo;
            </h4>
            <p className="text-sm text-tinta-2 mt-1">
              Cada pergunta do usuário é uma bifurcação. O objetivo é garantir que nenhum ramo termine em terra seca.
            </p>
          </div>

          {/* Filter branches */}
          <div className="flex flex-wrap gap-1.5 palco bg-painel p-1.5 rounded-lg">
            <button
              type="button" aria-pressed={activeBranch === 'all'} onClick={() => setActiveBranch('all')}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-colors ${
                activeBranch === 'all' ? 'bg-tucupi text-sobre-destaque font-semibold' : 'text-tinta-2 hover:text-tinta'
              }`}
            >
              Todos os Ramos
            </button>
            <button
              type="button" aria-pressed={activeBranch === '4'} onClick={() => setActiveBranch('4')}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-colors ${
                activeBranch === '4' ? 'bg-red-500 text-white font-semibold' : 'text-red-700 dark:text-red-300 hover:text-white'
              }`}
            >
              Ramo 4 (Emergência)
            </button>
            <button
              type="button" aria-pressed={activeBranch === '1'} onClick={() => setActiveBranch('1')}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-colors ${
                activeBranch === '1' ? 'bg-blue-500 text-white font-semibold' : 'text-tinta-2 hover:text-tinta'
              }`}
            >
              Ramo 1 (Horários)
            </button>
          </div>
        </div>

        {/* Tree Visual Flow */}
        <div className="p-6 bg-painel/50 space-y-4">
          {/* Root Node */}
          <div className="p-4 palco grao bg-fundo text-tinta rounded-xl border border-linha shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold text-destaque uppercase mb-1.5">
              <span>[NÓ RAIZ — CHEGADA DO MORADOR]</span>
            </div>
            <p className="text-sm font-mono text-tinta">
              &ldquo;Oi! Sou o Guia Saúde Guamá. Posso ajudar com: horários das UBS, documentos para consulta e vacinação.&rdquo;
            </p>
          </div>

          {/* Emergency Branch (Priority 1) */}
          {(activeBranch === 'all' || activeBranch === '4') && (
            <div className="p-4 sm:p-5 bg-red-500/10 rounded-xl border border-red-500/30">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs sm:text-sm font-bold text-red-800 dark:text-red-200 flex items-center gap-1.5 uppercase tracking-wide">
                  <AlertOctagon className="w-4 h-4 text-red-800 dark:text-red-200" />
                  <span>RAMO 4: EMERGÊNCIA MÉDICA (VERIFICADO PRIMEIRO!)</span>
                </span>
                <span className="text-xs text-red-800 dark:text-red-200 font-semibold">Prioridade Máxima</span>
              </div>
              <p className="text-sm text-red-800 dark:text-red-200 mb-2.5">
                <strong>Gatilhos:</strong> &ldquo;dor no peito&rdquo;, &ldquo;falta de ar&rdquo;, &ldquo;sangramento&rdquo;, &ldquo;desmaio&rdquo;, &ldquo;infarto&rdquo;, &ldquo;machucar&rdquo;
              </p>
              <div className="p-3.5 bg-cartao rounded-lg border border-red-500/30 text-sm text-red-800 dark:text-red-200 font-mono">
                ↳ <strong>FOLHA CRÍTICA:</strong> &ldquo;Isso pode ser urgente. Ligue 192 (SAMU) agora ou vá à UPA mais próxima. Não espere resposta por aqui!&rdquo;
              </div>
            </div>
          )}

          {/* Branch 1: Horários */}
          {(activeBranch === 'all' || activeBranch === '1') && (
            <div className="p-4 sm:p-5 bg-cartao rounded-xl border border-linha shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-blue-800 dark:text-blue-200 uppercase tracking-wide">
                  RAMO 1: &ldquo;horário / abre / funciona / sábado&rdquo;
                </span>
                <span className="text-xs text-tinta-3">Nó de Decisão: Escolha da UBS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2">
                <div className="p-3.5 bg-blue-500/10 rounded-lg border border-blue-500/30 text-sm">
                  <strong className="text-blue-800 dark:text-blue-200 block mb-1">↳ Opção 1: UBS Guamá</strong>
                  <p className="text-tinta-2 font-mono text-xs sm:text-sm">
                    Rua [conferir] · Seg-Sex 7h-17h · Sábado fechado [Conferido 03/2026]
                  </p>
                </div>
                <div className="p-3.5 bg-blue-500/10 rounded-lg border border-blue-500/30 text-sm">
                  <strong className="text-blue-800 dark:text-blue-200 block mb-1">↳ Opção 2: UBS Terra Firme</strong>
                  <p className="text-tinta-2 font-mono text-xs sm:text-sm">
                    Rua [conferir] · Seg-Sex 7h-17h · Sáb 8h-12h [Conferido 03/2026]
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Branch 2: Documentos */}
          {activeBranch === 'all' && (
            <div className="p-4 sm:p-5 bg-cartao rounded-xl border border-linha shadow-2xs">
              <span className="text-xs sm:text-sm font-bold text-indigo-800 dark:text-indigo-200 uppercase tracking-wide block mb-2">
                RAMO 2: &ldquo;documento / o que levar / precisa&rdquo;
              </span>
              <div className="p-3.5 bg-indigo-500/10 rounded-lg border border-indigo-500/30 text-sm text-indigo-800 dark:text-indigo-200 font-mono">
                ↳ <strong>FOLHA DE DOCUMENTOS:</strong> Cartão SUS + Documento com foto + Comprovante de residência no bairro.
              </div>
            </div>
          )}

          {/* Branch 3: Vacinação */}
          {activeBranch === 'all' && (
            <div className="p-4 sm:p-5 bg-cartao rounded-xl border border-linha shadow-2xs">
              <span className="text-xs sm:text-sm font-bold text-destaque uppercase tracking-wide block mb-2">
                RAMO 3: &ldquo;vacina / vacinação infantil / campanhas&rdquo;
              </span>
              <div className="p-3.5 bg-destaque/10 rounded-lg border border-destaque/25 text-sm text-tinta font-mono leading-relaxed">
                Pergunta: &ldquo;Vacina de criança ou de adulto?&rdquo;<br />↳ <strong>Criança:</strong> calendário infantil + link oficial<br />↳ <strong>Adulto:</strong> campanhas ativas + link oficial
              </div>
            </div>
          )}

          {/* Branch 5: Não Entendi / Saída Segura */}
          {activeBranch === 'all' && (
            <div className="p-4 sm:p-5 bg-cartao-2 rounded-xl border border-linha">
              <span className="text-xs sm:text-sm font-bold text-tinta uppercase tracking-wide block mb-2">
                RAMO 5: NÃO ENTENDI (SAÍDA SEGURA SEM BECO SEM SAÍDA)
              </span>
              <div className="p-3.5 bg-cartao rounded-lg border border-linha text-sm text-tinta font-mono">
                ↳ <strong>FOLHA DE RECUPERAÇÃO:</strong> &ldquo;Não peguei essa. Posso ajudar com: (1) horários, (2) documentos ou (3) vacinação. Se preferir, ligue no 136 (Disque Saúde).&rdquo;
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive 8-Item Responsibility Checklist */}
      <div className="bg-cartao rounded-xl border border-linha p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-destaque uppercase tracking-wider mb-0.5">
              <Shield className="w-4 h-4" />
              <span>Auditoria de Projeto</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-tinta font-display">
              Checklist Final de Responsabilidade Ética (8 Itens)
            </h4>
            <p className="text-sm text-tinta-3 mt-0.5">
              Marque cada item antes de apresentar para a banca ou comunidade escolar:
            </p>
          </div>
          <div className="text-right">
            <span className="text-sm font-mono font-bold text-destaque">
              {completedChecks} de {CHECKLIST_ITEMS.length} verificados
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const isChecked = !!checkedItems[idx];
            return (
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                key={idx}
                onClick={() => toggleCheck(idx)}
                className={`w-full text-left p-3.5 rounded-lg border text-sm cursor-pointer transition-all flex items-start gap-2.5 ${
                  isChecked
                    ? 'bg-destaque/10 border-destaque/25 text-tinta font-medium'
                    : 'bg-painel border-linha text-tinta-2 hover:bg-cartao-2'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-destaque shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-tinta-3 shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{item}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
