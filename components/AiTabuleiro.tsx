'use client';

import { useState } from 'react';
import { ExternalLink, Check, AlertTriangle, Sparkles, Filter, ChevronRight, Table } from 'lucide-react';
import { AI_TOOLS_DATA, AITool } from '@/data/courseData';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todas as 6 IAs' },
  { id: 'sources', label: 'Citação de Fontes Reais', toolId: 'perplexity' },
  { id: 'unlimited', label: 'Muitas Perguntas sem Limite', toolId: 'deepseek' },
  { id: 'writing', label: 'Escrita Longa e Refinada', toolId: 'claude' },
  { id: 'google', label: 'Integrado ao Google Docs', toolId: 'gemini' },
  { id: 'daily', label: 'Geração de Imagens & Diário', toolId: 'chatgpt' }
];

export default function AiTabuleiro() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTool, setSelectedTool] = useState<AITool>(AI_TOOLS_DATA[0]);
  const [showFullTable, setShowFullTable] = useState(false);

  const displayedTools = activeFilter === 'all'
    ? AI_TOOLS_DATA
    : AI_TOOLS_DATA.filter(tool => {
        const option = FILTER_OPTIONS.find(o => o.id === activeFilter);
        return option ? tool.id === option.toolId : true;
      });

  return (
    <div className="bg-cartao rounded-xl border border-linha shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-linha palco grao bg-fundo text-tinta">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-destaque uppercase tracking-wider mb-1">
              A Regra de Ouro das Ferramentas
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-tinta">
              O Tabuleiro das Ferramentas Gratuitas
            </h3>
            <p className="text-sm text-tinta-2 mt-1 max-w-2xl">
              Nenhuma IA é a melhor para tudo. Cada plataforma foi ajustada para um propósito. Conheça as cotas gratuitas e escolha a ferramenta certa sem gastar nada.
            </p>
          </div>

          <button
            type="button" aria-pressed={showFullTable} onClick={() => setShowFullTable(!showFullTable)}
            className="px-4 py-2 text-sm font-semibold text-tinta palco bg-painel hover:bg-cartao-2 border border-linha rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <Table className="w-4 h-4 text-destaque" />
            <span>{showFullTable ? 'Ver em Cartões' : 'Ver Tabela Comparativa Geral'}</span>
          </button>
        </div>

        {/* Filter Bar adhering to Anti-Slop (functional buttons with click handlers) */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1.5 palco bg-painel/80 rounded-lg border border-linha/60">
          <span className="text-xs text-tinta-3 px-2 py-1 flex items-center gap-1 font-medium">
            <Filter className="w-3.5 h-3.5 text-destaque" />
            <span>Filtro por Necessidade:</span>
          </span>
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button" aria-pressed={activeFilter === opt.id} onClick={() => setActiveFilter(opt.id)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === opt.id
                  ? 'bg-tucupi text-sobre-destaque font-semibold shadow-xs'
                  : 'text-tinta-2 hover:text-tinta hover:bg-cartao-2/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content View: Cards vs Table */}
      {showFullTable ? (
        /* Full Comparison Table */
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left text-sm text-tinta-2 border border-linha rounded-lg overflow-hidden">
            <thead className="bg-cartao-2 text-tinta font-semibold uppercase tracking-wider text-xs border-b border-linha">
              <tr>
                <th className="py-3 px-4">Ferramenta</th>
                <th className="py-3 px-4">Modelo Gratuito</th>
                <th className="py-3 px-4">Limite no Gratuito</th>
                <th className="py-3 px-4">Ponto Forte</th>
                <th className="py-3 px-4">Melhor Para</th>
                <th className="py-3 px-4">Acesso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linha-suave">
              {AI_TOOLS_DATA.map((tool) => (
                <tr key={tool.id} className="hover:bg-painel/80 transition-colors">
                  <td className="py-3 px-4 font-semibold text-tinta whitespace-nowrap">
                    <div>{tool.name}</div>
                    <div className="text-xs text-tinta-3 font-normal">{tool.nickname}</div>
                  </td>
                  <td className="py-3 px-4 font-mono text-tinta-2">{tool.modelFree}</td>
                  <td className="py-3 px-4 text-destaque font-medium">{tool.freeLimit}</td>
                  <td className="py-3 px-4">{tool.strongPoint}</td>
                  <td className="py-3 px-4 text-tinta-2">{tool.bestFor}</td>
                  <td className="py-3 px-4">
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-destaque hover:underline font-medium inline-flex items-center gap-1"
                    >
                      <span>Abrir</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* 2-Zone Cards Grid & Detail Viewer */
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-linha">
          {/* Tools Grid (Left) */}
          <div className="lg:col-span-7 p-6 bg-painel/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {displayedTools.map((tool) => {
                const isSelected = selectedTool.id === tool.id;
                return (
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    key={tool.id}
                    onClick={() => setSelectedTool(tool)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-cartao border-destaque/50 ring-2 ring-destaque/10 shadow-xs'
                        : 'bg-cartao border-linha hover:border-linha-forte shadow-2xs'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-1">
                      <span className="font-bold text-base text-tinta font-display">
                        {tool.name}
                      </span>
                      <span className="text-xs text-tinta-3 font-medium">
                        {tool.company}
                      </span>
                    </div>

                    <div className="text-sm font-medium text-destaque mb-2">
                      {tool.nickname}
                    </div>

                    <div className="text-sm text-tinta-2 line-clamp-2 mb-3">
                      {tool.bestFor}
                    </div>

                    <div className="pt-2.5 border-t border-linha-suave flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                      <span className="text-tinta-3 font-mono tabular-nums">
                        {tool.freeLimit}
                      </span>
                      <span className="text-destaque font-semibold flex items-center gap-0.5 whitespace-nowrap">
                        Ver detalhes <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Inspector (Right) */}
          <div className="lg:col-span-5 p-6 bg-cartao flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-linha-suave">
                <div>
                  <span className="text-xs text-tinta-3 font-medium uppercase tracking-wider">
                    Ficha Técnica da Ferramenta
                  </span>
                  <h4 className="text-2xl font-bold font-display text-tinta mt-0.5">
                    {selectedTool.name}
                  </h4>
                  <p className="text-sm font-semibold text-destaque">
                    {selectedTool.nickname} · {selectedTool.company}
                  </p>
                </div>

                <a
                  href={selectedTool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-sm font-semibold rounded-lg bg-destaque/10 text-destaque hover:bg-destaque/15 border border-destaque/25 transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Acessar</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Amazonian Metaphor from the PDF */}
              <div className="mt-4 p-4 bg-destaque/10 rounded-lg border border-destaque/25">
                <span className="text-xs sm:text-sm font-bold text-destaque block mb-1">
                  Analogia Amazônica (Prof. Bruno Duarte):
                </span>
                <p className="text-sm text-tinta leading-relaxed italic">
                  &ldquo;{selectedTool.amazonMetaphor}&rdquo;
                </p>
              </div>

              {/* Free Limit details */}
              <div className="mt-4 space-y-3.5 text-sm">
                <div>
                  <span className="font-semibold text-tinta block mb-0.5">
                    Regra do Modo Gratuito:
                  </span>
                  <p className="text-tinta-2 leading-relaxed">
                    {selectedTool.freeLimitDetails}
                  </p>
                </div>

                {/* Pros */}
                <div>
                  <span className="font-semibold text-tinta block mb-1">
                    Pontos Fortes no Gratuito:
                  </span>
                  <ul className="space-y-1.5 text-tinta-2">
                    {selectedTool.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-destaque shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Main limitation */}
                <div className="pt-2">
                  <span className="font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-4 h-4 text-amber-800 dark:text-amber-200" />
                    <span>Limitação Principal:</span>
                  </span>
                  <p className="text-tinta-2 leading-relaxed">
                    {selectedTool.limitation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-linha-suave text-xs sm:text-sm text-tinta-3 flex items-center justify-between">
              <span>Modelo Grátis: {selectedTool.modelFree}</span>
              <span className="text-destaque font-medium">Recomendado no Curso</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
